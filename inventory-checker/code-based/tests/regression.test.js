// Regression tests for confirmed review findings F2, F3 and the F4 gaps.
import { describe, it, expect } from 'vitest'
import { checkRequest } from '../src/rules.js'

const code = (item, quantity) => checkRequest(item, quantity).code

describe('F3 unknown item codes', () => {
  for (const item of ['XYZ', '', 'toString', 'constructor', '__proto__']) {
    it(`"${item}" is INVALID_INPUT`, () => expect(code(item, '1')).toBe('INVALID_INPUT'))
  }
})

describe('F4 input rules not covered by T1-T11', () => {
  for (const quantity of ['', '   ', '1.5', '-1', '1e1', '1234567']) {
    it(`quantity "${quantity}" is INVALID_INPUT`, () => expect(code('PEN', quantity)).toBe('INVALID_INPUT'))
  }
  it('surrounding spaces are ignored', () => expect(code('PEN', ' 25 ')).toBe('APPROVED'))
  it('quantity 1 is allowed', () => expect(code('PEN', '1')).toBe('APPROVED'))
  it('invalid input is reported before discontinued', () => expect(code('FILM', 'abc')).toBe('INVALID_INPUT'))
  it('discontinued is reported before the range', () => expect(code('FILM', '51')).toBe('DISCONTINUED'))
  it('range is reported before out of stock', () => expect(code('MARK', '51')).toBe('INVALID_QUANTITY'))
})
