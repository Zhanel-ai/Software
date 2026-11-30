// User-facing output only; decisions come from src/rules.js.
import './style.css'
import { ITEMS } from './src/data.js'
import { checkRequest } from './src/rules.js'

const options = Object.entries(ITEMS)
  .map(([code, item]) => `<option value="${code}">${code} - ${item.name}</option>`)
  .join('')
const rows = Object.entries(ITEMS)
  .map(([code, i]) => `<tr><td>${code}</td><td>${i.name}</td><td>${i.stock}</td><td>${i.reorder}</td><td>${i.active ? 'yes' : 'no'}</td></tr>`)
  .join('')

document.querySelector('#app').innerHTML = `
  <main>
    <h1>Inventory Checker</h1>
    <p>Can this quantity be issued? Fictional data; nothing is reserved or changed.</p>
    <table><thead><tr><th>Code</th><th>Item</th><th>Stock</th><th>Reorder</th><th>Active</th></tr></thead><tbody id="stock">${rows}</tbody></table>
    <form id="form" novalidate>
      <label for="item">Item</label>
      <select id="item">${options}</select>
      <label for="quantity">Quantity</label>
      <input id="quantity" type="text" inputmode="numeric" autocomplete="off" />
      <button type="submit" id="check">Check request</button>
    </form>
    <div id="result" role="status" aria-live="polite" hidden>
      <strong id="decision"></strong> <span id="code"></span>
      <p id="message"></p>
    </div>
  </main>`

const $ = (s) => document.querySelector(s)
// A result belongs to the values it was checked with; hide it when they change.
const clearResult = () => { $('#result').hidden = true }
$('#item').addEventListener('change', clearResult)
$('#quantity').addEventListener('input', clearResult)

$('#form').addEventListener('submit', (event) => {
  event.preventDefault()
  const r = checkRequest($('#item').value, $('#quantity').value)
  const box = $('#result')
  box.hidden = false
  box.className = r.approved ? 'ok' : 'no'
  $('#decision').textContent = r.approved ? 'Approved' : 'Rejected'
  $('#code').textContent = `[${r.code}]`
  $('#message').textContent = r.message
})
