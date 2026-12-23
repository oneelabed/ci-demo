const test = require('node:test');
const assert = require('node:assert');
const { add, multiply } = require('../src/math');

test('add returns the sum of two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('multiply returns the product of two numbers', () => {
  assert.strictEqual(multiply(4, 5), 20);
});
