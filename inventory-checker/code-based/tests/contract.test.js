// The common test cases T1–T11 of docs/CONTRACT.md.
import { describe, it, expect } from 'vitest'
import { checkRequest } from '../src/rules.js'
import { ITEMS } from '../src/data.js'

const CASES = [
  ['T1 normal', 'PEN', '10', 'APPROVED', '90 will remain'],
  ['T2 max per request', 'PEN', '50', 'APPROVED', '50 will remain'],
  ['T3 over max', 'PEN', '51', 'INVALID_QUANTITY', 'between 1 and 50'],
  ['T4 remaining equals reorder level', 'NOTE', '5', 'APPROVED', '10 will remain'],
  ['T5 just below reorder level', 'NOTE', '6', 'APPROVED_LOW_STOCK', '9 will remain'],
  ['T6 insufficient stock', 'NOTE', '16', 'INSUFFICIENT_STOCK', 'Only 15 in stock'],
  ['T7 out of stock', 'MARK', '1', 'OUT_OF_STOCK', 'out of stock'],
  ['T8 discontinued', 'FILM', '1', 'DISCONTINUED', 'discontinued'],
  ['T9 text input', 'PEN', 'abc', 'INVALID_INPUT', 'whole number'],
  ['T10 zero', 'PEN', '0', 'INVALID_QUANTITY', 'between 1 and 50'],
]

describe('common contract', () => {
  for (const [name, item, quantity, code, detail] of CASES) {
    it(name, () => {
      const r = checkRequest(item, quantity)
      expect(r.code).toBe(code)
      expect(r.message).toContain(detail)
      expect(r.approved).toBe(code.startsWith('APPROVED'))
    })
  }
  it('T11 repeated check gives the same result and keeps the stock', () => {
    const before = JSON.stringify(ITEMS)
    const results = [1, 2, 3].map(() => checkRequest('PEN', '10'))
    expect(new Set(results.map((r) => r.message)).size).toBe(1)
    expect(JSON.stringify(ITEMS)).toBe(before)
  })
})
