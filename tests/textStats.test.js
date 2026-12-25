import test from 'node:test'; import assert from 'node:assert/strict';
import { analyseText, formatMinutes } from '../src/textStats.js';
test('empty text is all zero', () => { const s=analyseText(''); assert.equal(s.words,0); assert.equal(s.sentences,0); });
test('counts words and characters', () => { const s=analyseText('Hello world'); assert.equal(s.words,2); assert.equal(s.characters,11); });
test('counts sentences', () => assert.equal(analyseText('One. Two! Three?').sentences,3));
test('counts paragraphs', () => assert.equal(analyseText('First para.\n\nSecond para.').paragraphs,2));
test('top words sorted by frequency', () => assert.deepEqual(analyseText('code code design').topWords[0],{word:'code',count:2}));
test('reading time uses 200 wpm', () => assert.equal(analyseText('word '.repeat(200)).readingMinutes,1));
test('formatMinutes handles seconds and minutes', () => { assert.equal(formatMinutes(0.5),'30 sec'); assert.equal(formatMinutes(2),'2.0 min'); });
