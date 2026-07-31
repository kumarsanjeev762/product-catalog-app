# product-catalog-app

## Product Catalog (Slice 1 skeleton)

An end-to-end skeleton of the product catalog web app: an Express API backed by an
in-memory seeded product list, plus a minimal static frontend that fetches and
renders the catalog.

Run the app with:

```
npm install
npm start
```

Then open `http://localhost:3000` in a browser to see the product grid, or call the
API directly.

| Method | Endpoint              | Description                          |
| ------ | --------------------- | ------------------------------------- |
| GET    | `/`                   | Static product catalog frontend       |
| GET    | `/api/products`       | List all products                     |
| GET    | `/api/products/:id`   | Get a single product by id            |
| GET    | `/api/health`         | Health check                          |

Edge cases: an unknown product id returns `404`, and a non-numeric id returns `400`.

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

Run tests with `npm test` (covers both the product catalog and expense approval APIs).
