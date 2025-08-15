# Todo List REST API (Node.js + Express + TypeScript)

## Stack

- Node.js + Express
- TypeScript
- express-validator (request validation)
- CORS
- In-memory storage

## Project Structure

```
src/
  index.ts              # Entry point, start server
  app.ts                # Express app setup
  routes/
    todo.ts             # Todo routes (CRUD)
  middleware/
    errorHandler.ts     # Error handling middleware
    validate.ts         # Request validation middleware
  models/
    todo.ts             # Todo type/interface
    store.ts            # In-memory storage
  utils/
    logger.ts           # Logging middleware
README.md
package.json
tsconfig.json
```

## Setup

```bash
yarn install      # Install dependencies
yarn build        # Compile TypeScript
# Development mode (auto-reload)
yarn dev
# Production mode
yarn start
```

## API Endpoints & Examples

### 1. Create Todo

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'
```

Response:

```json
{
  "id": "1723728392000",
  "title": "Buy milk",
  "completed": false
}
```

### 2. Get All Todos (with Pagination)

```bash
# page=2, limit=5
curl "http://localhost:3000/todos?page=2&limit=5"
```

Response:

```json
{
  "items": [
    {
      "id": "1723728392000",
      "title": "Buy milk",
      "completed": false
    }
    // ... up to 5 items
  ],
  "total": 12,
  "page": 2,
  "limit": 5,
  "totalPages": 3
}
```

### 3. Get Todo by ID

```bash
curl http://localhost:3000/todos/1723728392000
```

Response:

```json
{
  "id": "1723728392000",
  "title": "Buy milk",
  "completed": false
}
```

### 4. Update Todo

```bash
curl -X PUT http://localhost:3000/todos/1723728392000 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

Response:

```json
{
  "id": "1723728392000",
  "title": "Buy milk",
  "completed": true
}
```

### 5. Delete Todo

```bash
curl -X DELETE http://localhost:3000/todos/1723728392000
```

Response:
Status: 204 No Content

## Error Examples

- Validation error (POST /todos)

```json
{
  "errors": [
    {
      "msg": "Invalid value",
      "param": "title",
      "location": "body"
    }
  ]
}
```

- Not found (GET/PUT/DELETE /todos/:id)

```json
{
  "error": "Todo not found"
}
```

## Note

- Data is lost when server restarts (in-memory)
- Easy to extend (pagination, logging, testing, etc.)
