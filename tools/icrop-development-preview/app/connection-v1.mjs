// SPDX-License-Identifier: Apache-2.0
import { createHash, randomBytes } from 'node:crypto';

export const interfaceId = 'icrop.preview.connection';
export const versions = Object.freeze(['1.0']);
export const capability = 'preview.status';
export const editionIds = Object.freeze(['C2O-UNIVERSALIS', 'C2O', 'UNIVERSALIS']);
const tokenHash = token => createHash('sha256').update(token).digest('hex');
const identifier = /^[a-zA-Z0-9-]{1,64}$/;

export function connections({ fields, fail, no, liveOwner, editionOf }) {
 const grants = new Map();
 const credentials = new Map();
 const instance = randomBytes(16).toString('hex');
 const describe = edition => ({
  interface: interfaceId, versions, capabilities: [capability], instance,
  edition: edition.id, application: edition.app, systemPeer: edition.system,
 });
 function issue(actor, input) {
  fields(input, ['peerEdition', 'peerRole', 'peerId', 'capability', 'ttlSeconds']);
  const local = editionOf(actor.edition);
  if (!local || !editionIds.includes(input.peerEdition) || !['application','system-adapter'].includes(input.peerRole) ||
      typeof input.peerId !== 'string' || !identifier.test(input.peerId) || input.capability !== capability ||
      !Number.isInteger(input.ttlSeconds) || input.ttlSeconds < 1 || input.ttlSeconds > 600) fail(400,'INVALID_REQUEST');
  if (input.peerRole === 'system-adapter' && input.peerEdition !== actor.edition) no();
  for (const [id, grant] of grants) {
   if (grant.expires <= Date.now()) {
    credentials.delete(grant.digest);
    grants.delete(id);
   }
  }
  if (grants.size >= 128) fail(429, 'TRY_LATER');
  const id = randomBytes(16).toString('hex');
  const token = randomBytes(32).toString('hex');
  const digest = tokenHash(token);
  const grant = {
   ...input, id, digest, owner: actor.id, tenant: actor.tenant, edition: actor.edition, session: actor.digest,
   expires: Date.now() + input.ttlSeconds * 1000, version: null,
  };
  grants.set(id, grant);
  credentials.set(digest, grant);
  return { id, token, expires: grant.expires, destination: describe(local) };
 }
 function revoke(actor, id) {
  const grant = grants.get(id);
  if (!grant || grant.owner !== actor.id || grant.tenant !== actor.tenant || grant.edition !== actor.edition) no();
  credentials.delete(grant.digest);
  grants.delete(id);
  return { revoked: true };
 }
 function wire(auth, operation, request) {
  const token = /^Bearer ([a-f0-9]{64})$/.exec(auth ?? '')?.[1];
  if (!token) fail(401, 'AUTH_REQUIRED');
  const grant = credentials.get(tokenHash(token));
  if (!grant || grant.expires <= Date.now() || !liveOwner(grant)) no();
  const peerFields = ['peerEdition','peerRole','peerId','destination','capability'];
  fields(request, [...peerFields, operation === 'negotiate' ? 'versions' : 'version']);
  if (request.destination !== instance ||
      peerFields.some(key => key !== 'destination' && grant[key] !== request[key])) no();
  const target = describe(editionOf(grant.edition));
  if (operation === 'negotiate') {
   if (!Array.isArray(request.versions) || request.versions.length > 8 ||
       request.versions.some(version => typeof version !== 'string' || !/^\d{1,3}\.\d{1,3}$/.test(version))) {
    fail(400,'INVALID_REQUEST');
   }
   const version = versions.find(candidate => request.versions.includes(candidate));
   if (!version) fail(409,'NO_COMMON_VERSION');
   grant.version = version;
   return { ...target, version, capabilities: [grant.capability] };
  }
  if (!grant.version || request.version !== grant.version) fail(409,'NEGOTIATION_REQUIRED');
  return { ...target, version: grant.version, status: 'available' };
 }
 return { describe, issue, revoke, wire };
}

export async function connectPreview(origin, grant, peer, offered = versions) {
 const address = new URL(origin);
 if (address.protocol !== 'http:' || address.hostname !== '127.0.0.1' || address.origin !== origin) {
  throw Error('A local loopback origin is required.');
 }
 const payload = { ...peer, destination: grant.destination.instance, capability };
 async function send(operation, data) {
  const response = await fetch(origin + '/v1/connection/' + operation, {
   method: 'POST', redirect: 'error', signal: AbortSignal.timeout(4000),
   headers: { Origin: origin, 'Content-Type': 'application/json', Authorization: 'Bearer ' + grant.token },
   body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw Object.assign(Error(result.error), { status: response.status });
  return result;
 }
 const negotiated = await send('negotiate', { ...payload, versions: offered });
 if (negotiated.interface !== interfaceId || !offered.includes(negotiated.version) ||
     negotiated.instance !== payload.destination || !negotiated.capabilities.includes(capability)) {
  throw Error('Invalid connection negotiation response.');
 }
 return send('status', { ...payload, version: negotiated.version });
}
