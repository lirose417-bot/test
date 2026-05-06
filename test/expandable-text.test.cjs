const assert = require('node:assert/strict');
const test = require('node:test');
const { readFileSync, existsSync } = require('node:fs');

async function loadModule() {
  return import('../src/expandableText.ts');
}

test('toPositiveInteger normalizes invalid max line values', async () => {
  const ExpandableText = await loadModule();

  assert.equal(ExpandableText.toPositiveInteger('4', 3), 4);
  assert.equal(ExpandableText.toPositiveInteger('0', 3), 3);
  assert.equal(ExpandableText.toPositiveInteger('abc', 3), 3);
});

test('trimTail removes trailing whitespace and punctuation for a clean ellipsis boundary', async () => {
  const ExpandableText = await loadModule();

  assert.equal(ExpandableText.trimTail('文本，。  '), '文本');
});

test('findBestFitText returns the longest fitting prefix', async () => {
  const ExpandableText = await loadModule();
  const source = '一二三四五六七八九十';
  const result = ExpandableText.findBestFitText(source, (candidate) => candidate.length <= 6);

  assert.equal(result, '一二三四五六');
});

test('component constants match the visual spec', async () => {
  const ExpandableText = await loadModule();

  assert.equal(ExpandableText.TEXT_FONT_SIZE, 14);
  assert.equal(ExpandableText.MORE_FONT_SIZE, 12);
  assert.equal(ExpandableText.ICON_SIZE, 12);
  assert.equal(ExpandableText.LINE_HEIGHT, 18);
  assert.equal(ExpandableText.ELLIPSIS_MORE_GAP, 8);
});

test('Vue component is static and keeps required style rules', () => {
  const component = readFileSync('src/ExpandableText.vue', 'utf8');

  assert.match(component, /<script setup lang="ts">/);
  assert.match(component, /font-size:\s*14px/);
  assert.match(component, /line-height:\s*18px/);
  assert.match(component, /font-size:\s*12px/);
  assert.match(component, /width:\s*12px/);
  assert.match(component, /height:\s*12px/);
  assert.match(component, /margin-right:\s*8px/);
  assert.match(component, /\.expandable-text__more \{[\s\S]*?display:\s*inline/);
  assert.match(component, /\.expandable-text__ellipsis \{[\s\S]*?color:\s*inherit/);
  assert.match(component, /\.expandable-text__ellipsis \{[\s\S]*?vertical-align:\s*baseline/);
  assert.match(component, /\.expandable-text__action \{[\s\S]*?display:\s*inline-flex/);
  assert.match(component, /\.expandable-text__action \{[\s\S]*?align-items:\s*center/);
  assert.match(component, /\.expandable-text__more-label \{[\s\S]*?color:\s*var\(--expandable-text-action-color, #1677ff\)/);
  assert.doesNotMatch(component, /@click|addEventListener\('click'|lessText|收起/);
});

test('preview file is provided', () => {
  assert.equal(existsSync('preview.html'), true);
});
