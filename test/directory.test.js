import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const data = JSON.parse(readFileSync(join(root, 'data', 'resources.json'), 'utf8'));

const REQUIRED_FIELDS = [
  'id', 'type', 'title', 'provider', 'description', 'url', 'license',
  'cost', 'topics', 'audience', 'format', 'hours', 'educationOnly'
];
const ALLOWED_TYPES = ['course', 'article', 'tool', 'template', 'guide'];
const MEDICAL_ADVICE_KEYWORDS = [
  'diagnose', 'diagnosis', 'diagnosing', 'prescribe', 'prescription',
  'prescribing', 'treatment', 'treat ', 'treat,', 'treat.', 'dosage',
  'dose ', 'dose,', 'dose.', 'cure', 'cures', 'curing', 'patient-specific',
  'clinical decision', 'clinical-decision'
];

test('resources.json is valid JSON with a non-empty resources array', () => {
  assert.ok(Array.isArray(data.resources));
  assert.ok(data.resources.length > 0);
});

test('every resource has all required fields', () => {
  for (const resource of data.resources) {
    for (const field of REQUIRED_FIELDS) {
      assert.ok(
        Object.prototype.hasOwnProperty.call(resource, field),
        `missing field "${field}" in resource ${resource.id || '(unknown)'}`
      );
    }
  }
});

test('resource ids are unique', () => {
  const ids = data.resources.map((r) => r.id);
  assert.strictEqual(new Set(ids).size, ids.length, 'duplicate resource ids found');
});

test('every resource type is allowed', () => {
  for (const resource of data.resources) {
    assert.ok(
      ALLOWED_TYPES.includes(resource.type),
      `resource ${resource.id} has invalid type "${resource.type}"`
    );
  }
});

test('every resource is marked educationOnly', () => {
  for (const resource of data.resources) {
    assert.strictEqual(resource.educationOnly, true, `resource ${resource.id} is not educationOnly`);
  }
});

test('no resource description contains medical-advice language', () => {
  for (const resource of data.resources) {
    const lower = resource.description.toLowerCase();
    for (const keyword of MEDICAL_ADVICE_KEYWORDS) {
      assert.ok(
        !lower.includes(keyword.toLowerCase()),
        `resource ${resource.id} description contains medical-advice keyword "${keyword}"`
      );
    }
  }
});

test('every url uses http or https, and every local link resolves under site/', () => {
  const base = new URL('http://localhost/');
  for (const resource of data.resources) {
    let url;
    try {
      url = new URL(resource.url, base);
    } catch (err) {
      assert.fail(`resource ${resource.id} has invalid url: ${resource.url}`);
    }
    assert.ok(
      url.protocol === 'http:' || url.protocol === 'https:',
      `resource ${resource.id} url is not http/https: ${resource.url}`
    );
    if (url.origin === base.origin) {
      const pathname = url.pathname.replace(/\/$/, '').replace(/^\//, '') || '';
      const localPath = join(root, 'site', pathname);
      assert.ok(
        existsSync(localPath),
        `resource ${resource.id} local link does not exist: ${url.pathname}`
      );
    }
  }
});

test('local guide files exist under site/guides/', () => {
  const guides = readdirSync(join(root, 'site', 'guides'));
  assert.ok(guides.length >= 3, 'expected at least 3 guide files under site/guides/');
});
