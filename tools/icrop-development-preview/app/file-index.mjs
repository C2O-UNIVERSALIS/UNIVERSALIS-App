// SPDX-License-Identifier: Apache-2.0
import { profile } from './profile.mjs';

const files = new Map(profile.files.map(file => [file.id, file]));

export function listFiles(principal, owns) {
 return [...files.values()].filter(file => owns(principal, file)).map(metadata);
}

export function findFile(id, principal, owns) {
 const file = files.get(id);
 return owns(principal, file) ? metadata(file) : null;
}

function metadata({ id, title, revision }) {
 return { id, title, revision };
}
