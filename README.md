# E-commerce Backend (Express + MongoDB)

## Quick Start
1. Install deps: `npm i`
2. Set env in `.env` (optional):
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce
```
3. Run dev: `npm run dev`

## Endpoints
- `GET /` health
- `GET /api/products` list (supports ?q=&minPrice=&maxPrice=&category=)
- `GET /api/products/:id`
- `POST /api/products` {name, price, stock, description?, category?, imageUrl?}
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

- `POST /api/orders/buy` {productId, qty, userName?, email?}
- `POST /api/orders` {userName?, email?, items:[{productId, qty}]}
- `GET /api/orders`
- `GET /api/orders/:id`
- `PATCH /api/orders/:id/status` {status: "PENDING"|"PAID"|"CANCELLED"}
- `DELETE /api/orders/:id`