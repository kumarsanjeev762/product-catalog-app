# product-catalog-app

## Expense Approval API

A simple in-memory expense approval workflow, seeded with 3 sample expenses.

| Method | Endpoint                | Description                                   |
| ------ | ------------------------ | ---------------------------------------------- |
| GET    | `/expenses`              | List all expenses                              |
| GET    | `/expenses/:id`          | Get a single expense                           |
| POST   | `/expenses`              | Submit a new expense (`employee`, `amount`, `description`) |
| POST   | `/expenses/:id/approve`  | Approve a submitted expense                    |
| POST   | `/expenses/:id/reject`   | Reject a submitted expense                     |
| POST   | `/expenses/:id/pay`      | Mark an approved expense as paid               |

Valid status transitions: `submitted` → `approved`/`rejected`, `approved` → `paid`. Invalid transitions return `409`, missing expenses return `404`, and invalid submissions return `400`.

Run tests with `npm test`.
