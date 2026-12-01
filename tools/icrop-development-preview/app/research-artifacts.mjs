// SPDX-License-Identifier: Apache-2.0
import { createHash } from 'node:crypto';

export const artifactHash = content => createHash('sha256').update(content, 'utf8').digest('hex');

export function migrateArtifactRegistry(db, bindings) {
 db.exec(`
  CREATE TABLE research_artifacts (
   owner TEXT NOT NULL REFERENCES principals(id),
   tenant TEXT NOT NULL, edition TEXT NOT NULL,
   collection TEXT NOT NULL, tablet TEXT NOT NULL, subject TEXT NOT NULL,
   resource TEXT NOT NULL REFERENCES resources(id),
   source_revision INTEGER NOT NULL CHECK (source_revision > 0),
   sha256 TEXT NOT NULL CHECK (length(sha256) = 64 AND sha256 NOT GLOB '*[^0-9a-f]*'),
   origin TEXT NOT NULL CHECK (origin IN ('retained-w08-binding', 'human-registration')),
   research_status TEXT NOT NULL DEFAULT 'pending-review' CHECK (research_status = 'pending-review'),
   registered_at INTEGER NOT NULL,
   PRIMARY KEY (owner, tenant, edition, collection, tablet, subject, resource)
  );
 `);
 for (const binding of bindings) {
 const retained = db.prepare(`
  SELECT * FROM resources
  WHERE id=? AND owner=? AND tenant=? AND edition=? AND kind='research' AND deleted=0
 `).get(binding.resource,binding.owner,binding.tenant,binding.edition);
 if (retained) {
  db.prepare(`
   INSERT INTO research_artifacts(owner, tenant, edition, collection, tablet, subject,
      resource, source_revision, sha256, origin, registered_at)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'retained-w08-binding', ?)
  `).run(retained.owner, retained.tenant, retained.edition, binding.collection,binding.tablet,binding.subject,retained.id,
   retained.revision, artifactHash(retained.content), Date.now());
 }
 }
}
