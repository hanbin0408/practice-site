import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pyeongToSqm } from '../src/convert.js';

test('0평은 0㎡', () => {
  assert.equal(pyeongToSqm(0), 0);
});

test('1평은 3.31㎡', () => {
  assert.equal(pyeongToSqm(1), 3.31);
});

test('32평은 105.79㎡', () => {
  assert.equal(pyeongToSqm(32), 105.79);
});

test('소수 평수도 변환', () => {
  assert.equal(pyeongToSqm(24.5), 80.99);
});

test('음수는 RangeError', () => {
  assert.throws(() => pyeongToSqm(-1), RangeError);
});

test('숫자가 아니면 TypeError', () => {
  assert.throws(() => pyeongToSqm('10'), TypeError);
  assert.throws(() => pyeongToSqm(NaN), TypeError);
});
