import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import handler from '../api/georgyrevazashvili_yandex_ru.js';
import { lcm } from '../src/lcm.js';

for (const [x, y, expected] of [
  ['6', '8', '24'],
  ['12', '12', '12'],
  ['1', '123', '123'],
  ['007', '05', '35'],
  ['9007199254740993', '2', '18014398509481986'],
  ['1000000000000000000000', '25', '1000000000000000000000'],
]) {
  test(`lcm(${x}, ${y})`, () => {
    assert.equal(lcm(x, y), expected);
    assert.equal(lcm(y, x), expected);
  });
}

test('rejects invalid numbers in either position', () => {
  for (const value of ['', '0', '000', '-1', '+2', '1.5', '2.0', '1e3', '0xff', ' 3', '3\n', '2a']) {
    assert.equal(lcm(value, '5'), 'NaN');
    assert.equal(lcm('5', value), 'NaN');
  }
});

test('HTTP response body, content type and method', async (t) => {
  const server = createServer(handler);
  t.after(() => server.close());
  await new Promise((resolve, reject) => {
    server.once('error', reject).listen(0, '127.0.0.1', resolve);
  });
  const url = `http://127.0.0.1:${server.address().port}/api/georgyrevazashvili_yandex_ru`;
  for (const [query, expected] of [
    ['y=8&x=6', '24'],
    ['', 'NaN'],
    ['x=1', 'NaN'],
    ['y=1', 'NaN'],
    ['x=&y=3', 'NaN'],
    ['x=2&x=4&y=3', 'NaN'],
    ['x=2&y=3&y=3', 'NaN'],
    ['x=2%20&y=3', 'NaN'],
  ]) {
    const response = await fetch(url + '?' + query);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/plain\b/);
    assert.equal(await response.text(), expected, query);
  }
  const response = await fetch(url, { method: 'POST' });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET');
});
