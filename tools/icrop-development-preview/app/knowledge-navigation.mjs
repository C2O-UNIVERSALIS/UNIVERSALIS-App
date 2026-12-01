// SPDX-License-Identifier: Apache-2.0
import { profile } from './profile.mjs';

const { families, sections } = profile;
const subjects = new Map(families.map(family => [family.id, family]));

// Explicit local fixture assignments. Project, assistant and Sentinel collections are outside this assignment.
const assignments = new Map(profile.accounts.filter(([,kind]) => kind === 'human')
 .map(([id,,edition,tenant]) => [id,{edition,tenant}]));
const editions = new Map(profile.editions.map(({id,environments}) => [id,environments]));

function levelSummary(edition, environment) {
 const level = environment.id;
 return { id: level, label: level[0].toUpperCase() + level.slice(1),
  collection: `${edition.toLowerCase()}.${level}.human-knowledge` };
}

export function navigateKnowledge(principal, parts, owns, listResearch) {
 const scope = assignments.get(principal.id);
 if (!scope || !owns(principal, { ...scope, owner: principal.id })) return null;
 const environments = editions.get(scope.edition);
 const levels = environments.map(environment => levelSummary(scope.edition, environment));
 if (!parts.length) return { edition: scope.edition, levels };
 const [collection, tablet, subject, artifactId] = parts;
 const level = levels.find(item => item.collection === collection);
 if (!level || parts.length > 4) return null;
 const environment = environments.find(item => item.id === level.id);
 const collectionId = `${level.id}.human-knowledge`;
 const relationships = environment.relationships.filter(row => row.reference?.collectionId === collectionId);
 const firstPath = relationships[0]?.reference.path.split('/');
 const tabletTitle = firstPath?.[1];
 if (!tablet) return { id: collection, name: 'Human Knowledge', suite: firstPath?.[0],
  tablets: tabletTitle ? [{ id: 'master-tablet', title: tabletTitle }] : [] };
 if (tablet !== 'master-tablet' || !tabletTitle) return null;
 if (!subject) return { title: tabletTitle, sections,
  availableArtifacts: listResearch(collection, tablet).filter(record =>
   relationships.some(row => row.familyId === record.subject)).length,
  pendingSubjects: relationships.filter(row => row.applicability === 'pending').length,
  subjects: relationships.map(row => ({
  id: row.familyId, name: subjects.get(row.familyId).name, applicability: row.applicability,
 })) };
 const relationship = relationships.find(row => row.familyId === subject);
 if (!relationship) return null;
 const research = listResearch(collection, tablet, subject);
 if (artifactId) {
  const record = research.find(row => row.id === artifactId);
  return record ? { ...record, type: 'synthetic research fixture' } : null;
 }
 const { id, name, scope: subjectScope } = subjects.get(subject);
 return {
  id, name, scope: subjectScope, applicability: relationship.applicability,
  completion: 'Pending review', availability: research.length ? 'Synthetic research fixture available' : 'No research artifacts available',
  artifacts: research.map(({ id, title }) => ({ id, title })),
 };
}
