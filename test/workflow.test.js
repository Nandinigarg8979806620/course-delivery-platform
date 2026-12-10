import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';

const port = 43000 + Math.floor(Math.random() * 1000);
const dataDir = await mkdtemp(join(tmpdir(), 'courseflow-test-'));
const processHandle = spawn(process.execPath, ['server.js'], {
  cwd: process.cwd(), env: {...process.env, PORT: String(port), DATA_DIR: dataDir}, stdio: ['ignore', 'pipe', 'pipe']
});
let startup = '';
processHandle.stdout.on('data', chunk => startup += chunk);
processHandle.stderr.on('data', chunk => startup += chunk);
await Promise.race([
  (async () => { while (!startup.includes('CourseFlow running')) await new Promise(r => setTimeout(r, 20)); })(),
  once(processHandle, 'exit').then(() => { throw Error(`Server exited during test startup: ${startup}`); })
]);
const base = `http://127.0.0.1:${port}`;
async function request(path, {cookie, method='GET', body}={}) {
  const response = await fetch(base + path, {method, headers: {'content-type':'application/json', ...(cookie?{cookie}:{})}, body: body ? JSON.stringify(body) : undefined});
  const contentType = response.headers.get('content-type') || '';
  return {status:response.status, body:contentType.includes('json') ? await response.json() : await response.text(), cookie:response.headers.get('set-cookie')?.split(';')[0]};
}
async function login(email) { const result = await request('/api/auth/login', {method:'POST', body:{email,password:'DemoPass123!'}}); assert.equal(result.status, 200); return result.cookie; }

test('enforces role access, course states, bulk results, filtering, and CSV export', async () => {
  const instructor = await login('instructor@courseflow.test');
  const learner = await login('learner@courseflow.test');
  assert.equal((await request('/api/courses', {method:'POST', cookie:learner, body:{title:'No',description:'No',category:'No'}})).status, 403);
  const created = await request('/api/courses', {method:'POST', cookie:instructor, body:{title:'Test quality course',description:'Regression coverage',category:'Quality'}});
  assert.equal(created.status, 201); const id = created.body.course.id;
  assert.equal((await request(`/api/courses/${id}/publish`, {method:'POST',cookie:instructor,body:{}})).status, 422);
  assert.equal((await request(`/api/courses/${id}/lessons`, {method:'POST',cookie:instructor,body:{title:'One',content:'One lesson'}})).status, 201);
  assert.equal((await request(`/api/courses/${id}/publish`, {method:'POST',cookie:instructor,body:{}})).body.course.status, 'published');
  const bulk = await request(`/api/courses/${id}/bulk-enroll`, {method:'POST',cookie:instructor,body:{emails:['nora@courseflow.test','missing@test.invalid','nora@courseflow.test']}});
  assert.deepEqual(bulk.body.results.map(r=>r.status), ['enrolled','unknown','already_enrolled']);
  const filtered = await request('/api/courses?category=Quality&status=published&page=1', {cookie:instructor});
  assert.ok(filtered.body.items.some(course => course.id === id));
  assert.equal((await request(`/api/courses/${id}/enroll`, {method:'POST',cookie:learner,body:{}})).status, 201);
  const mine = await request('/api/courses?mine=1&page=1', {cookie:learner});
  assert.ok(mine.body.items.some(course => course.id === id));
  const csv = await request(`/api/courses/${id}/progress.csv`, {cookie:instructor});
  assert.equal(csv.status, 200); assert.match(csv.body, /nora@courseflow\.test/);
  assert.equal((await request(`/api/courses/${id}/archive`, {method:'POST',cookie:instructor,body:{}})).body.course.status, 'archived');
  assert.equal((await request(`/api/courses/${id}/restore`, {method:'POST',cookie:instructor,body:{}})).body.course.status, 'published');
  assert.equal((await request(`/api/courses/${id}`, {method:'PATCH',cookie:instructor,body:{title:''}})).status, 422);
});

test.after(async () => { processHandle.kill(); await once(processHandle, 'exit'); await rm(dataDir, {recursive:true,force:true}); });
