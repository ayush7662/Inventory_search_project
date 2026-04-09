# Zeerostock Assignment - Inventory Search API + UI

This project implements a full-stack inventory search system that enables buyers to filter and discover surplus stock across multiple suppliers.
It features a React-based frontend with dynamic search filters for product name, category, and price range.
The backend is built using Node.js and Express, providing RESTful APIs to handle search queries efficiently.
The system ensures accurate and fast filtering with support for multiple conditions and real-time results display.
This project demonstrates full-stack development skills, including frontend design, backend API development, and data handling.

## Tech Stack

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Data Source:** Static JSON file (`backend/data/inventory.json`)
- **Styling:** Clean, professional custom CSS 

## Features Implemented

- `GET /search` API with optional filters:
  - `q` 
  - `category` 
  - `minPrice`
  - `maxPrice`
- Case-insensitive search for product name and category
- Filter combinations (all params can be used together)
- If no filter is sent, returns full inventory
- Edge-case handling:
  - empty query values are ignored
  - invalid numeric prices return `400`
  - `minPrice > maxPrice` returns `400`
  - no matches returns `[]`
- React UI with:
  - search input
  - category dropdown
  - min and max price fields
  - result table
  - loading state
  - no-results state
  - error state

## Folder Structure

```text
inventory-search-project/
├── backend/
│   ├── data/inventory.json
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductRow.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Backend Search Logic 

`/search` starts from the full inventory list and progressively applies filters only when each query parameter is present.

1. Validate numeric params (`minPrice`, `maxPrice`)
2. Reject invalid ranges (`minPrice > maxPrice`)
3. Apply case-insensitive partial match for `q`
4. Apply case-insensitive exact match for `category`
5. Apply min/max numeric comparisons for price

This approach keeps the endpoint simple, readable, and easy to extend.

## Performance Improvement for Large Datasets

For large datasets, I would move inventory into a database and add indexes on:

- `LOWER(product_name)` 
- `category`
- `price`

This avoids scanning the full dataset on every request and keeps response time fast as data grows.

## Run Locally

### 1) Start backend

```bash
cd backend
npm install
npm run dev
```

Server runs at `http://localhost:5000`.

### 2) Start frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

If needed, set API URL in frontend environment:

```bash
VITE_API_BASE_URL=http://localhost:5000
```


## Notes

- The codebase is intentionally structured for interview readability.
- Inputs and API responses are designed to cleanly support extension (pagination, sorting, DB integration).


## Author
- Ayush Raj
