// SPDX-License-Identifier: Apache-2.0
import { readFileSync } from 'node:fs';
export const profile = JSON.parse(readFileSync(new URL('./edition.json', import.meta.url), 'utf8'));
