// SPDX-License-Identifier: Apache-2.0
import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { readFileSync, existsSync, mkdirSync, chmodSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listFiles, findFile } from './file-index.mjs';
import { migrateSchema, requireCurrentSchema } from './schema.mjs';
import { navigateKnowledge } from './knowledge-navigation.mjs';
import { artifactHash } from './research-artifacts.mjs';
import { profile } from './profile.mjs';
import { connections } from './connection-v1.mjs';

// Local, synthetic research prototype. No external network, real data, arbitrary paths or commands.
const args=process.argv.slice(2), opt=(k,d)=>{const i=args.indexOf(k);return i<0?d:args[i+1];};
const dbPath=opt('--db',fileURLToPath(new URL('../local-data/workspace.sqlite',import.meta.url)));
const port=Number(opt('--port',String(profile.port ?? 8787)));
if(!Number.isInteger(port)||port<0||port>65535) throw Error('Invalid port');
const init=args.includes('--init');
const migrate=args.includes('--migrate');
const previewEdition = opt('--edition', profile.id ?? null);
const editionOf = id => profile.editions.find(item => item.id === id);
if ((profile.id && previewEdition !== profile.id) || (previewEdition !== null && !editionOf(previewEdition))) {
 throw Error('Unsupported preview edition.');
}
const sessionName = profile.id ? 'icrop-' + profile.id.toLowerCase() : 'w08session';
if (init && migrate) throw Error('Choose --init or --migrate.');
if(init&&existsSync(dbPath)) throw Error('Refusing to overwrite existing database');
if(!init&&!existsSync(dbPath)) throw Error('Initialize a new fixture database using --init first');
process.umask(0o077); mkdirSync(dirname(dbPath),{recursive:true,mode:0o700});
const db=new DatabaseSync(dbPath); db.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=2000;');
if (migrate) {
 try {
  migrateSchema(db, profile.bindings);
  console.log('Fixture schema is current.');
 } finally {
  db.close();
 }
 process.exit(0);
}
const q=(s,...p)=>db.prepare(s).get(...p), all=(s,...p)=>db.prepare(s).all(...p), run=(s,...p)=>db.prepare(s).run(...p);
const now=()=>Date.now(), token=()=>randomBytes(32).toString('hex'), id=()=>randomBytes(16).toString('hex'), hash=x=>createHash('sha256').update(x).digest('hex');
const POLICY='W08-fixture-policy-1', CAPREV='W08-fixture-capabilities-1';
class RequestError extends Error {
 constructor(status, code) {
  super(code);
  this.status = status;
  this.code = code;
 }
}
const fail=(status,code)=>{throw new RequestError(status,code);};
const no=()=>fail(404,'NOT_AVAILABLE');
const tx=f=>{db.exec('BEGIN IMMEDIATE');try{const x=f();db.exec('COMMIT');return x;}catch(e){db.exec('ROLLBACK');throw e;}};
const suites=['Research','Production and Development','Economy','Optimization','Knowledge','Assurance','Operations','Governance','Organization and File System','Book and Encyclopedia','Learning and Education','Communication and Collaboration','Data and Memory','Operating Avatar and Assistant','Creativity and Multimedia','Integration and Interoperability'];
const perspectives=['Base','Meta','Super','Hyper','Ultra','Quantum','Magic','Transformative'];
const capabilities=['knowledge.discover','knowledge.read','research.read','capability.discover','delegation.issue','delegation.revoke','operation.inspect','automation.pause','automation.resume','fixture.mutate','fixture.delete','fixture.recovery.inspect','evidence.read'];
if(init){
 db.exec(`CREATE TABLE principals(id TEXT PRIMARY KEY,kind TEXT NOT NULL,edition TEXT NOT NULL,tenant TEXT NOT NULL,salt TEXT NOT NULL,secret_hash TEXT NOT NULL,paused INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE sessions(digest TEXT PRIMARY KEY,principal TEXT NOT NULL REFERENCES principals(id),expires INTEGER NOT NULL,revoked INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE resources(id TEXT PRIMARY KEY,owner TEXT NOT NULL REFERENCES principals(id),edition TEXT NOT NULL,tenant TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 1,deleted INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE snapshots(resource TEXT PRIMARY KEY REFERENCES resources(id),revision INTEGER NOT NULL);
 CREATE TABLE grants(id TEXT PRIMARY KEY,issuer TEXT NOT NULL REFERENCES principals(id),recipient TEXT NOT NULL REFERENCES principals(id),resource TEXT NOT NULL REFERENCES resources(id),action TEXT NOT NULL,purpose TEXT NOT NULL,edition TEXT NOT NULL,tenant TEXT NOT NULL,policy TEXT NOT NULL,caprev TEXT NOT NULL,starts INTEGER NOT NULL,expires INTEGER NOT NULL,remaining INTEGER NOT NULL,revoked INTEGER NOT NULL DEFAULT 0);
 CREATE TABLE receipts(id TEXT PRIMARY KEY,actor TEXT NOT NULL,owner TEXT NOT NULL,action TEXT NOT NULL,resource TEXT NOT NULL,revision INTEGER NOT NULL,policy TEXT NOT NULL,outcome TEXT NOT NULL,at INTEGER NOT NULL);
 CREATE TABLE operations(actor TEXT NOT NULL,key TEXT NOT NULL,digest TEXT NOT NULL,receipt TEXT NOT NULL REFERENCES receipts(id),PRIMARY KEY(actor,key));`);
 const accounts=[];
 tx(()=>{for(const [name,kind,edition,tenant] of profile.accounts){
 if (previewEdition && edition !== previewEdition) continue;
 const password=token(),salt=token();run('INSERT INTO principals(id,kind,edition,tenant,salt,secret_hash) VALUES(?,?,?,?,?,?)',name,kind,edition,tenant,salt,scryptSync(password,salt,64).toString('hex'));accounts.push({username:name,password});}
 for(const r of profile.resources){
 if (previewEdition && r[2] !== previewEdition) continue;
 run('INSERT INTO resources(id,owner,edition,tenant,kind,title,content) VALUES(?,?,?,?,?,?,?)',...r);run('INSERT INTO snapshots VALUES(?,1)',r[0]);}});
 migrateSchema(db, profile.bindings);
 try{chmodSync(dbPath,0o600);}catch{} db.close();console.log(JSON.stringify({warning:'Synthetic local credentials. Keep private; not for production. Store securely; no reset provided.',accounts},null,2));process.exit(0);
}
requireCurrentSchema(db);
const publicPrincipal=p=>({id:p.id,kind:p.kind,edition:p.edition,tenant:p.tenant,paused:!!p.paused});
const actorKinds = new Set(['human', 'assistant', 'sentinel']);
function requireLiveSession(sessionRecord) {
 if (!sessionRecord || sessionRecord.revoked !== 0 ||
     !Number.isSafeInteger(sessionRecord.expires) || sessionRecord.expires <= now()) {
  fail(401, 'AUTH_REQUIRED');
 }
}
function session(req) {
 const cookie = (req.headers.cookie || '').split(';').map(value => value.trim())
  .find(value => value.startsWith(sessionName + '='))?.slice(sessionName.length + 1);
 if (!cookie || !/^[a-f0-9]{64}$/.test(cookie)) fail(401, 'AUTH_REQUIRED');
 const principal = q('SELECT p.*,s.digest,s.expires,s.revoked FROM sessions s JOIN principals p ON p.id=s.principal WHERE s.digest=?', hash(cookie));
 requireLiveSession(principal);
 if (previewEdition && principal.edition !== previewEdition) fail(401,'AUTH_REQUIRED');
 if (!actorKinds.has(principal.kind)) no();
 return principal;
}
function fields(x,required,optional=[]){if(!x||typeof x!=='object'||Array.isArray(x)||required.some(k=>!Object.hasOwn(x,k))||Object.keys(x).some(k=>![...required,...optional].includes(k)))fail(400,'INVALID_REQUEST');}
function str(x,min=1,max=100){if(typeof x!=='string'||x.length<min||x.length>max)fail(400,'INVALID_REQUEST');return x;}
function integer(x,min,max){if(!Number.isSafeInteger(x)||x<min||x>max)fail(400,'INVALID_REQUEST');return x;}
function human(p){if(p.kind!=='human')no();}
const bridge = connections({
 fields, fail, no, editionOf,
 liveOwner(grant) {
  const record = q(`SELECT p.kind,p.paused,p.tenant,p.edition,s.expires,s.revoked
   FROM sessions s JOIN principals p ON p.id=s.principal WHERE s.digest=? AND p.id=?`,
   grant.session,grant.owner);
  return record?.kind === 'human' && record.paused === 0 && record.revoked === 0 &&
   Number.isSafeInteger(record.expires) && record.expires > now() &&
   record.tenant === grant.tenant && record.edition === grant.edition;
 },
});
function own(p,r){return r&&r.owner===p.id&&r.edition===p.edition&&r.tenant===p.tenant;}
function resource(rid){return q('SELECT * FROM resources WHERE id=?',rid);}
function registeredResearch(p, collection, tablet, subject) {
 const rows = all(`
  SELECT r.id,r.title,r.content,r.revision,a.subject,a.sha256,a.origin,a.research_status,a.registered_at
  FROM research_artifacts a JOIN resources r ON r.id=a.resource AND r.owner=a.owner
   AND r.tenant=a.tenant AND r.edition=a.edition AND r.revision=a.source_revision
  WHERE a.owner=? AND a.tenant=? AND a.edition=? AND a.collection=? AND a.tablet=?
   AND (? IS NULL OR a.subject=?) AND r.kind='research' AND r.deleted=0 ORDER BY r.id
 `, p.id,p.tenant,p.edition,collection,tablet,subject??null,subject??null);
 return rows.filter(row => artifactHash(row.content) === row.sha256);
}

function registerResearch(req, parts, input) {
 fields(input, ['resourceId']);
 const resourceId = str(input.resourceId);
 return tx(() => {
  const actor = session(req);
  human(actor);
  const target = navigateKnowledge(actor, parts, own, () => []);
  const source = resource(resourceId);
  if (!target || !own(actor, source) || source.kind !== 'research' || source.deleted !== 0) no();
  const timestamp = now();
  const sha256 = artifactHash(source.content);
  const result = run(`
   INSERT INTO research_artifacts(owner,tenant,edition,collection,tablet,subject,resource,
    source_revision,sha256,origin,registered_at)
   VALUES(?,?,?,?,?,?,?,?,?,'human-registration',?)
   ON CONFLICT(owner,tenant,edition,collection,tablet,subject,resource) DO NOTHING
  `, actor.id,actor.tenant,actor.edition,...parts,resourceId,source.revision,sha256,timestamp);
  if (result.changes === 0) fail(409,'ALREADY_REGISTERED');
  return { id: resourceId, sha256, researchStatus: 'pending-review',
   receiptId: receipt(actor,source,'research.register','COMMITTED') };
 });
}
function grantIsLive(grant, at) {
 return grant.revoked === 0 &&
  Number.isSafeInteger(grant.starts) && grant.starts >= 0 && grant.starts <= at &&
  Number.isSafeInteger(grant.expires) && grant.expires > at &&
  Number.isSafeInteger(grant.remaining) && grant.remaining >= 1 && grant.remaining <= 10;
}
function authorized(p,rid,action,gid){const live=q('SELECT expires,revoked FROM sessions WHERE digest=? AND principal=?',p.digest,p.id);requireLiveSession(live);if(!actorKinds.has(p.kind))no();const r=resource(rid);if(!r||r.edition!==p.edition||r.tenant!==p.tenant)no();if(r.deleted&&action!=='fixture.recovery.inspect')no();if(action==='knowledge.read'&&r.kind!=='knowledge'||action==='research.read'&&r.kind!=='research'||['fixture.mutate','fixture.delete','fixture.recovery.inspect'].includes(action)&&r.id!=='fixture-edit')no();
 if(p.kind==='human'){if(gid!==undefined||!own(p,r))no();return {r,g:null};}
 const g=typeof gid==='string'?q('SELECT * FROM grants WHERE id=?',gid):null;const issuer=g?q('SELECT * FROM principals WHERE id=?',g.issuer):null;
 if(!g||!grantIsLive(g,now())||!issuer||issuer.kind!=='human'||!own(issuer,r)||g.recipient!==p.id||g.resource!==rid||g.action!==action||g.tenant!==p.tenant||g.edition!==p.edition||g.policy!==POLICY||g.caprev!==CAPREV||issuer.paused!==0)no();
 if(p.kind==='sentinel'&&action!=='fixture.recovery.inspect'||p.kind==='assistant'&&!['knowledge.read','research.read','fixture.mutate'].includes(action))no();return {r,g};}
function receipt(p,r,action,outcome){const rid=id();run('INSERT INTO receipts VALUES(?,?,?,?,?,?,?,?,?)',rid,p.id,r.owner,action,r.id,r.revision,POLICY,outcome,now());return rid;}
function consume(g){if(g){if(!grantIsLive(g,now()))no();run('UPDATE grants SET remaining=remaining-1 WHERE id=?',g.id);}}
function read(p,rid,action,gid){return tx(()=>{const {r,g}=authorized(p,rid,action,gid);const result={id:r.id,title:r.title,content:r.content,revision:r.revision,kind:r.kind};consume(g);return {...result,receiptId:receipt(p,r,action,'PREPARED_LOCAL_RESPONSE')};});}
function issue(p,b){human(p);fields(b,['recipient','resourceId','action','purpose','ttlSeconds','maximumOperations']);str(b.recipient);str(b.resourceId);str(b.action);str(b.purpose,1,120);integer(b.ttlSeconds,1,600);integer(b.maximumOperations,1,10);return tx(()=>{const r=resource(b.resourceId),recipient=q('SELECT * FROM principals WHERE id=?',b.recipient);if(!own(p,r)||r.deleted||!recipient||recipient.edition!==p.edition||recipient.tenant!==p.tenant)no();if(!((recipient.kind==='assistant'&&['knowledge.read','research.read','fixture.mutate'].includes(b.action))||(recipient.kind==='sentinel'&&b.action==='fixture.recovery.inspect')))no();authorized(p,r.id,b.action);const gid=id(),start=now();run('INSERT INTO grants(id,issuer,recipient,resource,action,purpose,edition,tenant,policy,caprev,starts,expires,remaining,revoked) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,0)',gid,p.id,recipient.id,r.id,b.action,b.purpose,p.edition,p.tenant,POLICY,CAPREV,start,start+b.ttlSeconds*1000,b.maximumOperations);const receiptId=receipt(p,r,'delegation.issue','COMMITTED');return {grantId:gid,expiresAt:start+b.ttlSeconds*1000,receiptId};});}
function revoke(p,gid){human(p);return tx(()=>{const g=q('SELECT * FROM grants WHERE id=? AND issuer=?',gid,p.id);if(!g)no();run('UPDATE grants SET revoked=1 WHERE id=?',gid);return {revoked:true,receiptId:receipt(p,resource(g.resource),'delegation.revoke','COMMITTED')};});}
function pause(p,state){human(p);return tx(()=>{run('UPDATE principals SET paused=? WHERE id=?',state?1:0,p.id);return {paused:state,receiptId:receipt(p,{id:'workspace',owner:p.id,revision:0},state?'automation.pause':'automation.resume','COMMITTED')};});}
function operation(p,b){fields(b,['capabilityId','resourceId'],['delegationId','expectedRevision','parameters','idempotencyKey']);const a=str(b.capabilityId),rid=str(b.resourceId);if(b.delegationId!==undefined)str(b.delegationId);if(!capabilities.includes(a))no();
 if(['knowledge.read','research.read'].includes(a)){if(Object.keys(b).some(k=>!['capabilityId','resourceId','delegationId'].includes(k)))fail(400,'INVALID_REQUEST');return read(p,rid,a,b.delegationId);}
 if(a==='fixture.recovery.inspect'){if(Object.keys(b).some(k=>!['capabilityId','resourceId','delegationId'].includes(k)))fail(400,'INVALID_REQUEST');return tx(()=>{const {r,g}=authorized(p,rid,a,b.delegationId);const snap=q('SELECT revision FROM snapshots WHERE resource=?',rid);const disposition=r.deleted?'DENY_DELETED':snap?.revision!==r.revision?'HOLD_STALE':'ELIGIBLE_FOR_REVIEW';consume(g);return {disposition,receiptId:receipt(p,r,a,disposition)};});}
 if(!['fixture.mutate','fixture.delete'].includes(a))no();if(a==='fixture.delete')human(p);str(b.idempotencyKey,8,128);integer(b.expectedRevision,1,1e9);fields(b.parameters,a==='fixture.mutate'?['content']:[]);if(a==='fixture.mutate')str(b.parameters.content,1,2000);
 const digest=hash(JSON.stringify([a,rid,b.delegationId??null,b.expectedRevision,b.parameters.content??null]));return tx(()=>{const {r,g}=authorized(p,rid,a,b.delegationId);const prior=q('SELECT * FROM operations WHERE actor=? AND key=?',p.id,b.idempotencyKey);if(prior){if(prior.digest!==digest)fail(409,'CONFLICT');return {state:'COMPLETED',replay:true,receiptId:prior.receipt};}if(r.revision!==b.expectedRevision)fail(409,'CONFLICT');
 run('UPDATE resources SET content=?,deleted=?,revision=revision+1 WHERE id=?',a==='fixture.delete'?'':b.parameters.content,a==='fixture.delete'?1:0,rid);consume(g);const receiptId=receipt(p,resource(rid),a,'COMMITTED');run('INSERT INTO operations VALUES(?,?,?,?)',p.id,b.idempotencyKey,digest,receiptId);return {state:'COMPLETED',replay:false,receiptId,revision:r.revision+1};});}
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",'X-Frame-Options':'DENY'};
function send(res,status,data,extra={}){res.writeHead(status,{...headers,...extra});res.end(typeof data==='string'?data:JSON.stringify(data));}
async function body(req){if(req.headers['content-type']?.split(';')[0]!=='application/json')fail(415,'JSON_REQUIRED');let size=0,chunks=[];for await(const c of req){size+=c.length;if(size>16384)fail(413,'TOO_LARGE');chunks.push(c);}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{fail(400,'INVALID_JSON');}}
const dummySalt=token(), dummyHash=scryptSync(token(),dummySalt,64);
const failures = new Map();
const throttleWindowMs = 60_000;
const accountFailureLimit = 12;
const globalFailureLimit = 60;

function login(req, res, credentials) {
 fields(credentials, ['username', 'password']);
 str(credentials.username, 1, 100);
 str(credentials.password, 1, 128);
 const cutoff = now() - throttleWindowMs;
 let failureCount = 0;
 for (const [account, attempts] of failures) {
  const recent = attempts.filter(time => time > cutoff);
  if (recent.length) failures.set(account, recent);
  else failures.delete(account);
  failureCount += recent.length;
 }
 const attempts = failures.get(credentials.username) ?? [];
 if (attempts.length >= accountFailureLimit || failureCount >= globalFailureLimit) {
  fail(429, 'TRY_LATER');
 }
 const principal = q('SELECT * FROM principals WHERE id=?', credentials.username);
 const expected = principal && /^[a-f0-9]{128}$/.test(principal.secret_hash)
  ? Buffer.from(principal.secret_hash, 'hex') : dummyHash;
 const provided = scryptSync(credentials.password, principal?.salt ?? dummySalt, 64);
 if (!timingSafeEqual(provided, expected) || expected === dummyHash || !actorKinds.has(principal?.kind) ||
     (previewEdition && principal.edition !== previewEdition)) {
  attempts.push(now());
  failures.set(credentials.username, attempts);
  fail(401, 'AUTH_REQUIRED');
 }
 const raw = token();
 tx(() => {
  try {
   const old = session(req);
   run('UPDATE sessions SET revoked=1 WHERE digest=?', old.digest);
  } catch (error) {
   if (!(error instanceof RequestError) || ![401, 404].includes(error.status)) throw error;
  }
  run('INSERT INTO sessions(digest,principal,expires) VALUES(?,?,?)', hash(raw), principal.id, now() + 1_800_000);
 });
 return send(res, 200, publicPrincipal(principal), {
  'Set-Cookie': `${sessionName}=${raw}; Path=/; HttpOnly; SameSite=Strict; Max-Age=1800`,
 });
}
const server=http.createServer(async(req,res)=>{try{
 const host=`127.0.0.1:${server.address().port}`,origin=`http://${host}`;if(req.headers.host!==host||req.headers['sec-fetch-site']==='cross-site'||(req.headers.origin&&req.headers.origin!==origin))fail(403,'ORIGIN_REJECTED');
 const url=new URL(req.url,origin),path=url.pathname,method=req.method;if(url.search&&path!=='/v1/knowledge')fail(400,'INVALID_REQUEST');
 if(method==='GET'&&['/','/app.js','/style.css'].includes(path)){const file=path==='/'?'index.html':path.slice(1),type=file.endsWith('.html')?'text/html':file.endsWith('.js')?'text/javascript':'text/css';return send(res,200,readFileSync(new URL(file,import.meta.url),'utf8'),{'Content-Type':type+'; charset=utf-8'});}
 if(method==='POST'&&req.headers.origin!==origin)fail(403,'ORIGIN_REJECTED');
 const b=method==='POST'?await body(req):null;
 if(method==='POST'&&path==='/v1/session/login')return login(req,res,b);
 if(method==='POST'&&['/v1/connection/negotiate','/v1/connection/status'].includes(path)) {
  return send(res,200,bridge.wire(req.headers.authorization,path.split('/')[3],b));
 }
 const p=session(req);let result;
 if(method==='GET'&&path==='/v1/session')result={
  ...publicPrincipal(p), recoveryFixture: p.kind === 'human' && Boolean(own(p,resource('fixture-edit'))),
 };
 else if (method === 'GET' && path === '/v1/connection') {
  human(p);
  result = bridge.describe(editionOf(p.edition));
 }
 else if (method === 'POST' && path === '/v1/connection/grants') {
  human(p);
  if (p.paused !== 0) no();
  return send(res,201,bridge.issue(p,b));
 }
 else if (method === 'POST' && /^\/v1\/connection\/grants\/[a-f0-9]{32}\/revoke$/.test(path)) {
  human(p);
  fields(b,[]);
  result = bridge.revoke(p,path.split('/')[4]);
 }
 else if (method === 'GET' && path === '/v1/companion-fixtures') {
  human(p);
  result=all("SELECT id,kind FROM principals WHERE edition=? AND tenant=? AND kind IN ('assistant','sentinel') ORDER BY kind,id",p.edition,p.tenant);
 }
 else if (method === 'GET' && path === '/v1/research-artifacts') {
  human(p);
  result = all("SELECT id,title,revision FROM resources WHERE owner=? AND tenant=? AND edition=? AND kind='research' AND deleted=0 ORDER BY id",p.id,p.tenant,p.edition);
 }
 else if (method === 'POST' && /^\/v1\/knowledge-navigation(?:\/[^/]+){3}\/artifacts$/.test(path)) {
  human(p);
  return send(res,201,registerResearch(req,path.split('/').slice(3,6),b));
 }
 else if (method === 'GET' && /^\/v1\/knowledge-navigation(?:\/[^/]+){0,4}$/.test(path)) {
  human(p);
  result = navigateKnowledge(p, path.split('/').slice(3), own,
   (...scope) => registeredResearch(p,...scope));
  if (!result) no();
 }
 else if (method === 'GET' && path === '/v1/file-index') {
  human(p);
  result = listFiles(p, own);
 }
 else if (method === 'GET' && /^\/v1\/file-index\/[^/]+$/.test(path)) {
  human(p);
  result = findFile(path.split('/')[3], p, own);
  if (!result) no();
 }
 else if(method==='POST'&&path==='/v1/session/logout'){fields(b,[]);run('UPDATE sessions SET revoked=1 WHERE digest=?',p.digest);return send(res,200,{loggedOut:true},{'Set-Cookie':sessionName+'=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'});}
 else if(method==='GET'&&path==='/v1/suites'){const allocation=editionOf(p.edition).allocation;result={suites:suites.map((name,i)=>({id:`S${String(i+1).padStart(2,'0')}`,name})),perspectives,allocation,companionAllocation:{universalin:allocation,sentinel:allocation}};}
 else if(method==='GET'&&path==='/v1/capabilities')result={registered:capabilities,note:'Discovery does not confer authority.'};
 else if(method==='GET'&&path==='/v1/knowledge'){human(p);result=all('SELECT id,title,kind,revision FROM resources WHERE owner=? AND edition=? AND tenant=? AND deleted=0 ORDER BY id',p.id,p.edition,p.tenant);}
 else if(method==='GET'&&/^\/v1\/(knowledge|research)\/[^/]+$/.test(path)){const [, ,kind,rid]=path.split('/');result=read(p,rid,kind==='knowledge'?'knowledge.read':'research.read');}
 else if(method==='GET'&&path==='/v1/delegations'){result=all('SELECT id,issuer,recipient,resource,action,purpose,starts,expires,remaining,revoked FROM grants WHERE issuer=? OR recipient=? ORDER BY id',p.id,p.id);}
 else if(method==='POST'&&path==='/v1/delegations')result=issue(p,b);
 else if(method==='POST'&&/^\/v1\/delegations\/[a-f0-9]{32}\/revoke$/.test(path)){fields(b,[]);result=revoke(p,path.split('/')[3]);}
 else if(method==='POST'&&['/v1/automation/pause','/v1/automation/resume'].includes(path)){fields(b,[]);result=pause(p,path.endsWith('pause'));}
 else if(method==='POST'&&path==='/v1/operations')result=operation(p,b);
 else if(method==='GET'&&path==='/v1/evidence')result=all('SELECT * FROM receipts WHERE actor=? OR owner=? ORDER BY at,id',p.id,p.id);
 else if(method==='GET'&&/^\/v1\/(evidence|operations)\/[a-f0-9]{32}$/.test(path)){const r=q('SELECT * FROM receipts WHERE id=? AND (actor=? OR owner=?)',path.split('/')[3],p.id,p.id);if(!r)no();result=r;}
 else no();return send(res,200,result);
 }catch(e){if(!res.headersSent){const known=e instanceof RequestError;send(res,known?e.status:503,{error:known?e.code:'UNAVAILABLE'});}else res.end();}});
server.requestTimeout=10000;server.headersTimeout=5000;server.listen(port,'127.0.0.1',()=>console.log(JSON.stringify({listening:`http://127.0.0.1:${server.address().port}`})));
