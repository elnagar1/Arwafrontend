// Runs before "npm run build": stops a deploy that has no usable backend address.
const { readFileSync } = require('fs');
const { join } = require('path');

const file = 'src/environments/environment.production.ts';
const apiUrl = readFileSync(join(__dirname, '..', file), 'utf8').match(/^\s*apiUrl:\s*['"](.*?)['"]/m)?.[1];

if (!/^https?:\/\/.+\/api$/.test(apiUrl ?? '')) {
  console.error(`\nSet apiUrl in ${file} to your deployed backend, ending in /api with no trailing slash.\n`);
  process.exit(1);
}
