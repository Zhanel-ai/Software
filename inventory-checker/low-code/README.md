# Low-code version: Microsoft Power Apps canvas app

App name: "Inventory Checker (low-code)" (phone layout), built in Power Apps Studio on a university tenant.

- `InventoryChecker.msapp` - export (File > download a copy). Import it in Power Apps Studio to open it.
- `Src/` - the Power Fx source taken from the export, for reading and diffing.

## How it is put together

| Layer | Where |
|-------|-------|
| Sample data | `App.Formulas`: named formula `nfItems` |
| Inputs | `Dropdown1` (item code), `TextInput1` (quantity) |
| Validation and core logic | `Button1.OnSelect`: reason code |
| Output | `Label2.Text` (decision and message), `Label2.Visible` (hidden when inputs change) |

Everything is real and runs in the app; nothing is mocked. There is no data source, connector or flow.

## Platform restrictions and workarounds

- Needs a Microsoft account with a Power Apps licence; the app is not public. Others can use it only if it is shared with them.
- The export is a `.msapp` file; the YAML in `Src/` is for review and is not meant to be edited by hand.
- No built-in unit test run here: the common test cases were executed by hand in preview.
- The Studio formula bar uses the account locale (`;` and `;;`); the exported source uses `,` and `;`.
- Pressing Tab while filling property fields left a tab character in the hint text; found in the exported source and fixed.

Screenshots of the test cases: `../screenshots/low-code/`.
