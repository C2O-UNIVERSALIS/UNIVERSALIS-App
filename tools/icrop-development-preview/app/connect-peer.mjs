// SPDX-License-Identifier: Apache-2.0
import { profile } from './profile.mjs';
import { connectPreview } from './connection-v1.mjs';

const [origin, peerRole, peerId] = process.argv.slice(2);
try {
 if (!profile.id || !origin || !['application', 'system-adapter'].includes(peerRole) || !peerId) {
  throw Error('Usage: connect-peer.mjs <loopback-origin> <application|system-adapter> <peer-id>');
 }
 let input = '';
 for await (const chunk of process.stdin) {
  input += chunk;
  if (input.length > 16_384) throw Error('Connection grant input is too large.');
 }
 const result = await connectPreview(origin, JSON.parse(input), {peerEdition:profile.id,peerRole,peerId});
 console.log(JSON.stringify(result,null,2));
} catch (error) {
 console.error('Connection failed' + (error.status ? ' (HTTP ' + error.status + ')' : '. Check the local origin, grant and peer settings.'));
 process.exitCode = 1;
}
