// SPDX-License-Identifier: Apache-2.0
'use strict';
const $=id=>document.getElementById(id);let principal=null,selected=null,receivedGrants=[];
const message=x=>{$('message').textContent=x;};
async function api(path,data){const r=await fetch(path,{method:data===undefined?'GET':'POST',headers:data===undefined?{}:{'Content-Type':'application/json'},body:data===undefined?undefined:JSON.stringify(data),cache:'no-store'});const v=await r.json();if(!r.ok)throw Error(`${r.status}: ${v.error||'UNAVAILABLE'}`);return v;}
function go(tab){for(const x of document.querySelectorAll('.pane'))x.hidden=x.id!==tab;for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-current',String(b.dataset.tab===tab));}
function safe(fn){return async e=>{e?.preventDefault();try{await fn(e);}catch(err){message(err.message);if(err.message.startsWith('401:'))clear();}};}
function clear(){clearConnection();resetFiles();resetKnowledge();principal=null;selected=null;receivedGrants=[];$('workspace').hidden=true;$('loginPanel').hidden=false;for(const k of ['records','grants','suites','perspectives','grantSelect'])$(k).replaceChildren();for(const k of ['recordOutput','assistOutput','evidenceOutput'])$(k).textContent='';$('editPanel').hidden=true;$('inspectRecovery').hidden=true;$('resourceId').replaceChildren();$('recipient').replaceChildren();$('password').value='';$('editText').value='';}
function text(tag,t,cls){const n=document.createElement(tag);n.textContent=t;if(cls)n.className=cls;return n;}
function key(){return crypto.randomUUID();}
function resetFiles() {
 $('fileList').replaceChildren();
 $('fileStatus').textContent = '';
}

const knowledgeFields = ['knowledgeLevel', 'knowledgeCollection', 'knowledgeTablet', 'knowledgeSubject', 'knowledgeArtifact'];
let knowledgeRequest = 0;
let knowledgeLevels = [];
function knowledgeOptions(index, rows) {
 const field = $(knowledgeFields[index]);
 field.replaceChildren(new Option('Select…', ''), ...rows.map(row => new Option(row.label, row.id)));
 field.disabled = rows.length === 0;
}

function resetKnowledge() {
 knowledgeRequest++;
 knowledgeLevels = [];
 for (const id of knowledgeFields) {
  $(id).replaceChildren();
  $(id).disabled = true;
 }
 for (const id of ['knowledgeStatus', 'knowledgeScope', 'knowledgeSections', 'knowledgeResearchTitle', 'knowledgeResearchText', 'knowledgeProvenance', 'researchSource']) {
  $(id).textContent = '';
 }
 $('knowledgeStructure').hidden = true;
 $('knowledgeResearch').hidden = true;
 $('registerResearch').hidden = true;
}

async function loadKnowledge(depth) {
 const request = ++knowledgeRequest;
 const selected = knowledgeFields.slice(0, depth).map(id => $(id).value);
 for (let index = depth; index < knowledgeFields.length; index++) knowledgeOptions(index, []);
 $('knowledgeStatus').textContent = '';
 if (depth < 4) $('knowledgeScope').textContent = '';
 if (depth < 3) $('knowledgeStructure').hidden = true;
 $('knowledgeResearch').hidden = true;
 $('knowledgeResearchTitle').textContent = '';
 $('knowledgeResearchText').textContent = '';
 $('knowledgeProvenance').textContent = '';
 if (depth < 5) {
  $('registerResearch').hidden = true;
  $('researchSource').replaceChildren();
 }
 if (selected.includes('')) return;
 if (depth === 1) {
  const level = knowledgeLevels.find(row => row.id === selected[0]);
  if (level) knowledgeOptions(1, [{ id: level.collection, label: 'Human Knowledge' }]);
  return;
 }
 const parts = selected.slice(1).map(encodeURIComponent);
 const response = await api(['/v1/knowledge-navigation', ...parts].join('/'));
 if (request !== knowledgeRequest) return;
 switch (depth) {
  case 0:
   knowledgeLevels = response.levels;
   knowledgeOptions(0, knowledgeLevels);
   break;
  case 2:
   knowledgeOptions(2, response.tablets.map(row => ({ id: row.id, label: row.title })));
   break;
  case 3:
   knowledgeOptions(3, response.subjects.map(row => ({ id: row.id, label: row.name })));
   $('knowledgeSections').replaceChildren(...response.sections.map(section => text('li', section.join(' — '))));
   $('knowledgeStructure').hidden = false;
   $('knowledgeStatus').textContent = response.availableArtifacts
    ? `Synthetic research artifacts available: ${response.availableArtifacts}. Subjects pending review: ${response.pendingSubjects}.`
    : `No research artifacts available. Subjects pending review: ${response.pendingSubjects}.`;
   break;
  case 4:
   knowledgeOptions(4, response.artifacts.map(row => ({ id: row.id, label: row.title })));
   $('knowledgeScope').textContent = response.scope;
   $('knowledgeStatus').textContent = `${response.availability}. Completion: ${response.completion}.`;
   {
    const sources = await api('/v1/research-artifacts');
    if (request !== knowledgeRequest) return;
    const registered = new Set(response.artifacts.map(row => row.id));
    const available = sources.filter(row => !registered.has(row.id));
    $('researchSource').replaceChildren(new Option('Select…', ''), ...available.map(row => new Option(row.title, row.id)));
    $('registerResearch').hidden = available.length === 0;
   }
   break;
  case 5:
   $('knowledgeResearchTitle').textContent = response.title;
   $('knowledgeResearchText').textContent = response.content;
   $('knowledgeProvenance').textContent = `Source ${response.id}, revision ${response.revision}. ${response.origin === 'retained-w08-binding' ? 'Retained W08 binding' : 'Human registration'}. Research status: pending review. SHA-256 ${response.sha256}.`;
   $('knowledgeResearch').hidden = false;
   $('knowledgeStatus').textContent = `Opened ${response.title}. Synthetic research fixture.`;
   break;
 }
}

for (const [index, id] of knowledgeFields.entries()) $(id).onchange = safe(() => loadKnowledge(index + 1));
let connectionGrantId;
$('connectionGrant').onsubmit = safe(async () => {
 const actor = principal;
 const grant = await api('/v1/connection/grants', {
  peerEdition: $('peerEdition').value, peerRole: $('peerRole').value, peerId: $('peerId').value,
  capability: 'preview.status', ttlSeconds: 300,
 });
 if (principal !== actor) return;
 connectionGrantId = grant.id;
 $('connectionCredential').value = JSON.stringify(grant);
 $('revokeConnection').disabled = false;
 message('Connection granted for preview status.');
});
$('revokeConnection').onclick = safe(async () => {
 const grantId = connectionGrantId;
 if (!grantId) return;
 await api('/v1/connection/grants/' + grantId + '/revoke', {});
 clearConnection();
 message('Connection revoked.');
});
function clearConnection() {
 connectionGrantId = undefined;
 $('connectionCredential').value = '';
 $('revokeConnection').disabled = true;
}
$('registerResearch').onsubmit = safe(async () => {
 const request = knowledgeRequest;
 const parts = knowledgeFields.slice(1, 4).map(id => encodeURIComponent($(id).value));
 const submit = $('registerResearch').querySelector('button');
 submit.disabled = true;
 try {
  await api(['/v1/knowledge-navigation', ...parts, 'artifacts'].join('/'), { resourceId: $('researchSource').value });
  if (request !== knowledgeRequest) return;
  const refresh = loadKnowledge(4);
  const refreshRequest = knowledgeRequest;
  await refresh;
  if (refreshRequest === knowledgeRequest) {
   $('knowledgeStatus').textContent = 'Artifact registered. Research status: pending review.';
  }
 } finally {
  submit.disabled = false;
 }
});

async function files() {
 const account = principal;
 resetFiles();
 const rows = await api('/v1/file-index');
 if (principal !== account) return;
 $('fileList').replaceChildren(...rows.map(row => {
  const item = document.createElement('li');
  const button = text('button', row.title, 'secondary');
  button.type = 'button';
  button.onclick = safe(async () => {
   const file = await api('/v1/file-index/' + encodeURIComponent(row.id));
   if (principal === account && button.isConnected) {
    $('fileStatus').textContent = `${file.title}. ID ${file.id}. Revision ${file.revision}.`;
   }
  });
  item.append(button);
  return item;
 }));
 $('fileStatus').textContent = rows.length ? `Files available: ${rows.length}.` : 'No files in this workspace.';
}
async function display(){principal=await api('/v1/session');$('identity').textContent=`${principal.id} · ${principal.kind} · ${principal.edition} · ${principal.tenant}`;$('loginPanel').hidden=true;$('workspace').hidden=false;$('inspectRecovery').hidden=!principal.recoveryFixture;for(const b of document.querySelectorAll('nav button'))b.hidden=(principal.kind!=='human'&&['tablets','control','fileIndex','knowledgeNav'].includes(b.dataset.tab))||(principal.kind==='human'&&b.dataset.tab==='assistant');const s=await api('/v1/suites');$('perspectives').replaceChildren(...s.perspectives.map(x=>text('span',x)));$('suites').replaceChildren(...s.suites.map(x=>{const n=text('div','','suite');n.append(text('small',x.id),text('strong',x.name));return n;}));go('overview');}
async function records(){const rows=await api('/v1/knowledge');$('records').replaceChildren(...rows.map(x=>{const b=text('button',`${x.title} · rev ${x.revision}`,'secondary');b.onclick=safe(async()=>{selected=await api(`/v1/${x.kind==='research'?'research':'knowledge'}/${x.id}`);$('recordOutput').textContent=JSON.stringify(selected,null,2);$('editPanel').hidden=x.id!=='fixture-edit';$('editText').value=x.id==='fixture-edit'?selected.content:'';});return b;}));}
async function grants(){if(principal.kind==='human'){const partners=await api('/v1/companion-fixtures');const recipient=$('recipient');const selectedRecipient=recipient.value;recipient.replaceChildren(...partners.map(p=>new Option(p.id+' · '+p.kind,p.id)));if(partners.some(partner=>partner.id===selectedRecipient))recipient.value=selectedRecipient;const connection=await api('/v1/connection');$('peerEdition').replaceChildren(...[connection.edition,...['C2O-UNIVERSALIS','C2O','UNIVERSALIS'].filter(edition=>edition!==connection.edition)].map(edition=>new Option(edition,edition)));const resources=await api('/v1/knowledge');$('resourceId').replaceChildren(...resources.map(r=>{const o=text('option',r.title);o.value=r.id;return o;}));}const rows=await api('/v1/delegations');$('grants').replaceChildren(...rows.map(g=>{const n=text('div',`${g.action} · ${g.resource} · ${g.recipient} · ${g.revoked?'REVOKED':`${g.remaining} operations remaining`} · expires ${new Date(g.expires).toLocaleTimeString()}`,'grant');if(!g.revoked&&g.issuer===principal.id){const b=text('button','Revoke','secondary');b.onclick=safe(async()=>{await api(`/v1/delegations/${g.id}/revoke`,{});await grants();message('Grant revoked.');});n.append(document.createElement('br'),b);}return n;}));receivedGrants=rows.filter(g=>g.recipient===principal.id);$('grantSelect').replaceChildren(...receivedGrants.map(g=>{const o=text('option',`${g.action} · ${g.resource} · ${g.revoked?'REVOKED':'grant'}`);o.value=g.id;return o;}));}
async function evidence(){$('evidenceOutput').textContent=JSON.stringify(await api('/v1/evidence'),null,2);}
$('login').onsubmit=safe(async()=>{await api('/v1/session/login',{username:$('username').value,password:$('password').value});$('password').value='';await display();message('Signed in to synthetic workspace.');});$('logout').onclick=safe(async()=>{await api('/v1/session/logout',{});clear();message('Signed out.');});
for(const b of document.querySelectorAll('nav button'))b.onclick=safe(async()=>{go(b.dataset.tab);if(b.dataset.tab==='tablets')await records();if(b.dataset.tab==='fileIndex')await files();if(b.dataset.tab==='knowledgeNav')await loadKnowledge(0);if(['control','assistant'].includes(b.dataset.tab))await grants();if(b.dataset.tab==='evidence')await evidence();});
$('refreshRecords').onclick=safe(records);$('refreshGrants').onclick=safe(grants);$('refreshAssistant').onclick=safe(grants);$('refreshEvidence').onclick=safe(evidence);
$('pause').onclick=safe(async()=>{await api('/v1/automation/pause',{});message('Delegated work paused.');});$('resume').onclick=safe(async()=>{await api('/v1/automation/resume',{});message('Delegated work resumed; revoked grants remain revoked.');});
$('grant').onsubmit=safe(async()=>{await api('/v1/delegations',{recipient:$('recipient').value,resourceId:$('resourceId').value,action:$('action').value,purpose:$('purpose').value,ttlSeconds:Number($('ttl').value),maximumOperations:Number($('budget').value)});await grants();message('Scoped grant issued.');});
$('assist').onsubmit=safe(async()=>{$('assistOutput').textContent='';const g=receivedGrants.find(x=>x.id===$('grantSelect').value);if(!g)throw Error('Select an issued grant.');const b={capabilityId:g.action,resourceId:g.resource,delegationId:g.id};if(g.action==='fixture.mutate')Object.assign(b,{expectedRevision:Number($('assistRevision').value),parameters:{content:$('assistContent').value},idempotencyKey:key()});$('assistOutput').textContent=JSON.stringify(await api('/v1/operations',b),null,2);await grants();message('Scoped operation returned.');});
$('edit').onsubmit=safe(async()=>{if(!selected)throw Error('Select fixture first.');const v=await api('/v1/operations',{capabilityId:'fixture.mutate',resourceId:'fixture-edit',expectedRevision:selected.revision,parameters:{content:$('editText').value},idempotencyKey:key()});selected=await api('/v1/knowledge/fixture-edit');$('recordOutput').textContent=JSON.stringify(selected,null,2);await records();message(`Committed revision ${v.revision}.`);});
$('deleteRecord').onclick=safe(async()=>{if(!selected||!confirm('Logically delete the synthetic editable fixture? This prototype cannot restore it.'))return;await api('/v1/operations',{capabilityId:'fixture.delete',resourceId:'fixture-edit',expectedRevision:selected.revision,parameters:{},idempotencyKey:key()});selected=null;$('editPanel').hidden=true;$('recordOutput').textContent='';await records();message('Fixture deleted.');});
$('inspectRecovery').onclick=safe(async()=>{const v=await api('/v1/operations',{capabilityId:'fixture.recovery.inspect',resourceId:'fixture-edit'});message(v.disposition);});
(async()=>{try{await display();}catch{clear();}})();
