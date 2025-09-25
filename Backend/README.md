# EcoShop Backend (Express + MongoDB)

## Setup

1. Create a `.env` file in `Backend/` with:

```
MONGODB_URI=mongodb+srv://mirzahasanlimon619_db_user:tYiRt4wyVBb8xJBq@ecommerce.lolgxwl.mongodb.net/?retryWrites=true&w=majority&appName=Ecommerce
PORT=4000
```

2. Install dependencies:

```
npm install
```

3. Run dev server:

```
npm run dev
```

4. Seed products from mobile mock data:

```
npm run seed
```

## Endpoints
- `GET /` health check
- `GET /api/products` list products (supports `q`, `category`, `featured`, `inStock`, `sortBy`, `order`)
- `GET /api/products/:id` get one
- `POST /api/products` create
- `PUT /api/products/:id` update
- `DELETE /api/products/:id` delete
