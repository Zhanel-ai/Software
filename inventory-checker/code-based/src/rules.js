// Core logic and messages. Pure: never changes the item data.
import { ITEMS, MAX_PER_REQUEST } from './data.js'
import { parseRequest } from './validation.js'

const reject = (code, message) => ({ approved: false, code, message })
const approve = (code, message) => ({ approved: true, code, message })

export function checkRequest(itemCode, quantityText, items = ITEMS) {
  const request = parseRequest(items, itemCode, quantityText)
  if (!request.ok) return reject('INVALID_INPUT', 'Choose an item and enter the quantity as a whole number.')

  const { item, quantity } = request
  if (!item.active) return reject('DISCONTINUED', `${item.name} is discontinued and cannot be issued.`)
  if (quantity < 1 || quantity > MAX_PER_REQUEST) {
    return reject('INVALID_QUANTITY', `Quantity must be between 1 and ${MAX_PER_REQUEST}.`)
  }
  if (item.stock === 0) return reject('OUT_OF_STOCK', `${item.name} is out of stock.`)
  if (quantity > item.stock) return reject('INSUFFICIENT_STOCK', `Only ${item.stock} in stock.`)

  const remaining = item.stock - quantity
  if (remaining < item.reorder) {
    return approve('APPROVED_LOW_STOCK', `Approved. ${remaining} will remain - below the reorder level of ${item.reorder}.`)
  }
  return approve('APPROVED', `Approved. ${remaining} will remain.`)
}
