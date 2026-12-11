# Task2 - Products API

A simple Products API built with **Node.js** and **Express.js**.

## Features

- Products stored in an in-memory array (no database)
- Get all products
- Get a product by ID (Route Params)
- Filter products by category (Query Params)
- Logger middleware (logs HTTP method and URL)
- Validation middleware (ID must be a positive integer)
- All responses are in JSON

## Installation & Run

```bash
git clone https://github.com/tfp-nodejs/Task2-BesanNaser.git
cd Task2-BesanNaser
npm install
npm run dev
```

The server runs on `http://localhost:3000`

## Endpoints

| Method | URL | Description | Status |
|---|---|---|---|
| GET | `/products` | Get all products | 200 |
| GET | `/products/:id` | Get product by ID | 200 / 404 / 400 |
| GET | `/products?category=electronics` | Filter by category | 200 |

## Project Structure

```
├── controllers/   # request handling logic
├── data/          # in-memory products array
├── middlewares/   # logger + ID validation
├── routes/        # product routes (Express Router)
├── screenshots/   # Postman test screenshots
└── index.js       # app entry point
```

## Screenshots

### GET /products
![All products](screenshots/all-products.png.png)

### GET /products/2
![Product by id](screenshots/product-by-id.png.png)

### GET /products/99 (404 Not Found)
![Not found](screenshots/not-found-404.png.png)

### GET /products/abc (400 Bad Request)
![Invalid id](screenshots/invalid-id-400.png.png)

### GET /products?category=electronics
![Filter by category](screenshots/filter-category.png.png)

## Author

Besan Naser
