# Products Project

Full stack product management app built with React + TypeScript (frontend) and Node + Express + TypeScript + MongoDB (backend).

## Structure

products-typescript/

frontend/ → React + TypeScript + Vite

backend/ → Node + Express + TypeScript + MongoDB

Prerequisites

- Node.js v18+
- MongoDB running locally

## Getting Started

### Backend

```bash
cd backend
npm install
npm run seed    # seed the database
npm run dev     # runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev     # runs on http://localhost:5173
```

## API Endpoints

| Method | URL                          | Description          |
| ------ | ---------------------------- | -------------------- |
| GET    | /products                    | All products         |
| GET    | /products/search?q=          | Search products      |
| GET    | /products/category-list      | All categories       |
| GET    | /products/category/:category | Products by category |
| GET    | /products/:id                | Single product       |
| POST   | /products/add                | Add product          |
