import test from 'node:test'
import assert from 'node:assert/strict'
import { parseToAslGloss } from './aslGloss.js'

test('removes stop words and uppercases gloss', () => {
  assert.deepEqual(parseToAslGloss('The child is reading a book'), ['CHILD', 'READING', 'BOOK'])
})

test('moves time words to front and question words to end', () => {
  assert.deepEqual(parseToAslGloss('Where are you going tomorrow?'), ['TOMORROW', 'YOU', 'GOING', 'WHERE'])
})
