'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const src = fs.readFileSync(path.join(__dirname, 'index.ts'), 'utf8');
const fn = src.slice(
  src.indexOf('function getDatePickerCellValue'),
  src.indexOf('function getTimePickerCellValue'),
);

test('datetime type formats with YYYY-MM-DD HH:mm:ss', () => {
  assert.match(fn, /case 'datetime':\s*\n\s*cellValue = getFormatDate\(cellValue, props, 'YYYY-MM-DD HH:mm:ss'\)/);
});

test('datetimerange uses minutes-before-seconds format tokens', () => {
  assert.match(fn, /case 'datetimerange':[\s\S]*?'YYYY-MM-DD HH:mm:ss'/);
  assert.doesNotMatch(fn, /HH:ss:mm/);
});

test('filter equalDaterange for datetimerange uses corrected format', () => {
  assert.match(src, /equalDaterange\(cellValue, data, props, 'YYYY-MM-DD HH:mm:ss'\)/);
  assert.doesNotMatch(src, /HH:ss:mm/);
});
