// @vitest-environment jsdom
// UI wiring: findings F1 (stale result), F2 (truncated input) and F5 (no UI tests).
import { describe, it, expect, beforeEach, vi } from 'vitest'

const $ = (s) => document.querySelector(s)
const type = (s, value, event) => {
  $(s).value = value
  $(s).dispatchEvent(new Event(event, { bubbles: true }))
}
const check = (item, quantity) => {
  type('#item', item, 'change')
  type('#quantity', quantity, 'input')
  $('#form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
}

beforeEach(async () => {
  document.body.innerHTML = '<div id="app"></div>'
  vi.resetModules()
  await import('../main.js')
})

describe('user interface', () => {
  it('shows decision, reason code and message', () => {
    check('PEN', '10')
    expect($('#result').hidden).toBe(false)
    expect($('#decision').textContent).toBe('Approved')
    expect($('#code').textContent).toBe('[APPROVED]')
    expect($('#message').textContent).toBe('Approved. 90 will remain.')
    check('MARK', '1')
    expect($('#decision').textContent).toBe('Rejected')
    expect($('#code').textContent).toBe('[OUT_OF_STOCK]')
  })
  it('F1: changing the item hides the previous result', () => {
    check('PEN', '10')
    type('#item', 'MARK', 'change')
    expect($('#result').hidden).toBe(true)
  })
  it('F1: editing the quantity hides the previous result', () => {
    check('PEN', '10')
    type('#quantity', '60', 'input')
    expect($('#result').hidden).toBe(true)
  })
  it('F2: the field does not cut off typed or pasted text', () => {
    expect($('#quantity').getAttribute('maxlength')).toBeNull()
  })
})
