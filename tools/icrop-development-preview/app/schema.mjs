// SPDX-License-Identifier: Apache-2.0
import { migrateArtifactRegistry } from './research-artifacts.mjs';

const currentVersion = 2;
const maxSafeInteger = Number.MAX_SAFE_INTEGER;

export function schemaVersion(db) {
 return db.prepare('PRAGMA user_version').get().user_version;
}

export function requireCurrentSchema(db) {
 if (schemaVersion(db) !== currentVersion) {
  throw Error('Unsupported fixture schema. Run --migrate on a version 0 or 1 fixture database.');
 }
}

export function migrateSchema(db, bindings = []) {
 db.exec('BEGIN IMMEDIATE');
 try {
  const version = schemaVersion(db);
  if (version === 0) {
   // Adding a CHECK validates existing rows and retains their values and relationships.
   db.exec(`
    ALTER TABLE principals ADD COLUMN principal_validation INTEGER
      CONSTRAINT valid_principal CHECK (
        kind IN ('human', 'assistant', 'sentinel') AND paused IN (0, 1)
      );
    ALTER TABLE sessions ADD COLUMN session_validation INTEGER
      CONSTRAINT valid_session CHECK (
        typeof(expires) = 'integer' AND expires BETWEEN 0 AND ${maxSafeInteger}
        AND revoked IN (0, 1)
      );
    ALTER TABLE grants ADD COLUMN grant_validation INTEGER
      CONSTRAINT valid_grant CHECK (
        typeof(starts) = 'integer' AND starts BETWEEN 0 AND ${maxSafeInteger}
        AND typeof(expires) = 'integer' AND expires > starts AND expires <= ${maxSafeInteger}
        AND typeof(remaining) = 'integer' AND remaining BETWEEN 0 AND 10
        AND revoked IN (0, 1)
      );
    PRAGMA user_version = 1;
   `);
  }
  if (schemaVersion(db) === 1) {
   migrateArtifactRegistry(db, bindings);
   db.exec('PRAGMA user_version = 2');
  }
  requireCurrentSchema(db);
  db.exec('COMMIT');
 } catch (error) {
  db.exec('ROLLBACK');
  throw error;
 }
}
