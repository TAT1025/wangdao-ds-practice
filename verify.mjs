import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = (name) => readFileSync(new URL(name, import.meta.url));
const source = read('questions.js').toString('utf8');
const bank = JSON.parse(source.slice(source.indexOf('['), source.lastIndexOf(']') + 1));
const seen = new Set();
const sections = new Map();
const chapterTotals = Array.from({ length: 8 }, () => [0, 0]);
const images = new Set(readdirSync(new URL('assets/', import.meta.url)));
assert.equal(bank.length, 164);
let last = '';
for (const [i, question] of bank.entries()) {
  const { id, num, section, year, topic, title } = question;
  assert.equal(num, i + 1);
  assert.ok(!seen.has(id) && topic && title, id);
  seen.add(id);
  assert.match(id, /^[1-8]\.[1-7]-\d{2}$/);
  assert.equal(section, id.split('-')[0]);
  if (year !== null) assert.match(year, /^20(?:09|1\d|2[0-5])$/);
  const part = Number(Boolean(year));
  assert.equal(part, Number(num > 130));
  const key = part + id;
  assert.ok(key > last, '题目顺序错误 ' + id);
  last = key;
  chapterTotals[Number(id[0]) - 1][part]++;
  const expectedNumber = (sections.get(section) || 0) + 1;
  assert.equal(+id.slice(-2), expectedNumber, id);
  sections.set(section, expectedNumber);
  for (const side of ['q', 'a']) {
    const [first, end, height] = question[side];
    assert.ok(first > 0 && first <= end && end <= 392, id);
    const file = id + '-' + side + '.webp';
    assert.ok(images.delete(file), file);
    const data = read('assets/' + file);
    assert.equal(data.toString('ascii', 8, 16), 'WEBPVP8 ', file);
    assert.equal(data.readUInt32LE(4) + 8, data.length, file);
    assert.equal(data.readUInt16LE(26), 1175, file);
    assert.equal(data.readUInt16LE(28), height, file);
  }
}
assert.equal(images.size, 0);
assert.equal(sections.size, 27);
assert.deepEqual(chapterTotals, [
  [3, 0],
  [25, 10],
  [9, 1],
  [2, 0],
  [28, 6],
  [18, 10],
  [24, 3],
  [21, 4],
]);
assert.ok(read('数据结构综合应用题单.pdf').toString('ascii', 0, 5) === '%PDF-');
console.log('检查通过。8 章，27 小节，非真题 130 道，统考真题 34 道，题目与解析共 328 张。');
