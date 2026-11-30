# Feature contract – Inventory Checker: "Can I issue this quantity?"

## User, problem, feature, scope
The user is a fictional storekeeper in a small school supply room. When a teacher asks for supplies, the storekeeper
must quickly decide whether the requested quantity can be issued. Today this means reading a list and doing the
arithmetic by hand, which leads to promising items that are not there or forgetting that stock is running low.
The feature is a single check: the storekeeper chooses an item, types a quantity and presses "Check request". The
application answers Approved or Rejected, gives a reason code and a plain-language message, shows how many units
would remain, and warns when the remainder would fall below the item's reorder level. Only one feature is in scope.
The application does not issue or reserve anything, does not change stock, has no login, no database, no payments
and no real data. Items and quantities are fictional and fixed. The same contract is implemented twice: in source
code (HTML and JavaScript) and in a visual builder (Microsoft Power Apps), so that both can be compared with
identical test cases.

## Acceptance criteria
- AC1: A whole quantity from 1 to 50 that does not exceed the stock is Approved and the remaining stock is shown.
- AC2: A request larger than the stock, or for an item with no stock, is Rejected with a reason.
- AC3: An approved request that leaves less than the reorder level is marked as low stock; leaving exactly the reorder level is not.
- AC4: Invalid input (empty, text, decimal), a quantity outside 1–50 and a discontinued item give an understandable error.
- AC5: Checking never changes the stock; repeating a check gives the same result.
- AC6: Every answer shows a decision, a reason code and a message.

## Sample data (fictional)
| Code | Item | Stock | Reorder level | Active |
|---|---|---|---|---|
| PEN | Blue pen | 100 | 20 | yes |
| NOTE | Notebook A5 | 15 | 10 | yes |
| MARK | Whiteboard marker | 0 | 5 | yes |
| FILM | Overhead film | 40 | 5 | no (discontinued) |

## Inputs and outputs
Inputs: item code (chosen from the list), quantity (text). Outputs: decision (Approved / Rejected), reason code, message.

## Decision order and messages
| # | Condition | Code | Decision | Message |
|---|---|---|---|---|
| 1 | quantity is not a whole number (up to 6 digits), or the item is unknown | INVALID_INPUT | Rejected | Choose an item and enter the quantity as a whole number. |
| 2 | item discontinued | DISCONTINUED | Rejected | {name} is discontinued and cannot be issued. |
| 3 | quantity < 1 or > 50 | INVALID_QUANTITY | Rejected | Quantity must be between 1 and 50. |
| 4 | stock = 0 | OUT_OF_STOCK | Rejected | {name} is out of stock. |
| 5 | quantity > stock | INSUFFICIENT_STOCK | Rejected | Only {stock} in stock. |
| 6 | stock − quantity < reorder level | APPROVED_LOW_STOCK | Approved | Approved. {remaining} will remain - below the reorder level of {reorder}. |
| 7 | otherwise | APPROVED | Approved | Approved. {remaining} will remain. |

## Common test cases (written before either implementation)
| ID | Kind | Item | Quantity | Expected code | Expected message detail |
|---|---|---|---|---|---|
| T1 | normal | PEN | 10 | APPROVED | 90 will remain |
| T2 | boundary (max per request) | PEN | 50 | APPROVED | 50 will remain |
| T3 | boundary (over max) | PEN | 51 | INVALID_QUANTITY | between 1 and 50 |
| T4 | boundary (remaining = reorder level) | NOTE | 5 | APPROVED | 10 will remain |
| T5 | boundary (just below reorder level) | NOTE | 6 | APPROVED_LOW_STOCK | 9 will remain |
| T6 | error | NOTE | 16 | INSUFFICIENT_STOCK | Only 15 in stock |
| T7 | error | MARK | 1 | OUT_OF_STOCK | out of stock |
| T8 | error | FILM | 1 | DISCONTINUED | discontinued |
| T9 | invalid input | PEN | abc | INVALID_INPUT | whole number |
| T10 | boundary / invalid | PEN | 0 | INVALID_QUANTITY | between 1 and 50 |
| T11 | repeated operation | PEN | 10, three times | APPROVED each time | stock still 100 |
