# Todo List Backend API

A RESTful API for managing todos built with Express.js, TypeScript, and MongoDB.

## Features

- ✅ Create, Read, Update, Delete (CRUD) operations for todos
- ✅ MongoDB integration with Mongoose
- ✅ TypeScript for type safety
- ✅ Clean architecture with separation of concerns (Controller, Service, Schema)
- ✅ Error handling

## Project Structure

```
src/
├── app.ts                 # Main application setup
├── server.ts             # Server entry point
├── controller/           # Request handlers
│   └── todo.controller.ts
├── service/              # Business logic
│   └── todo.service.ts
├── schema/               # Database models
│   └── todoschema.ts
└── routes/               # Route definitions (currently integrated in controller)
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure MongoDB

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

Then update the `MONGO_URI` with your MongoDB connection string:

```
MONGO_URI=mongodb://localhost:27017/todolist
```

**Options:**
- **Local MongoDB**: `mongodb://localhost:27017/todolist`
- **MongoDB Atlas**: `mongodb+srv://username:password@cluster.mongodb.net/todolist`

### 3. Install and Run MongoDB (if using local)

**macOS:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

### 4. Start the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:4000`

## API Endpoints

### Base URL
```
http://localhost:4000/api
```

### Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/todos` | Get all todos | - |
| GET | `/api/todos/:id` | Get a specific todo | - |
| POST | `/api/todos` | Create a new todo | `{ title, description, completed? }` |
| PUT | `/api/todos/:id` | Update a todo | `{ title?, description?, completed? }` |
| DELETE | `/api/todos/:id` | Delete a todo | - |

## API Examples

### 1. Create a Todo

```bash
curl -X POST http://localhost:4000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn TypeScript",
    "description": "Complete TypeScript tutorial"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "65f1234567890abcdef12345",
    "title": "Learn TypeScript",
    "description": "Complete TypeScript tutorial",
    "completed": false
  }
}
```

### 2. Get All Todos

```bash
curl http://localhost:4000/api/todos
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65f1234567890abcdef12345",
      "title": "Learn TypeScript",
      "description": "Complete TypeScript tutorial",
      "completed": false
    }
  ]
}
```

### 3. Get a Specific Todo

```bash
curl http://localhost:4000/api/todos/65f1234567890abcdef12345
```

### 4. Update a Todo

```bash
curl -X PUT http://localhost:4000/api/todos/65f1234567890abcdef12345 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true
  }'
```

### 5. Delete a Todo

```bash
curl -X DELETE http://localhost:4000/api/todos/65f1234567890abcdef12345
```

## Database Schema

### Todo Model

```typescript
{
  title: string (required)
  description: string (required)
  completed: boolean (default: false)
}
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm start` - Start production server (requires build)
- `npm test` - Run tests (not implemented yet)

## Technologies Used

- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **ts-node-dev** - TypeScript execution with hot reload

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": {} // Error details
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## Future Enhancements

- [ ] Add authentication
- [ ] Add input validation middleware
- [ ] Add pagination for todos
- [ ] Add filtering and sorting
- [ ] Add unit and integration tests
- [ ] Add API documentation (Swagger/OpenAPI)
- [ ] Add logging
- [ ] Add rate limiting

## Troubleshooting

### MongoDB Connection Issues

If you see "Database connection failed", ensure:
1. MongoDB is running locally OR
2. Your MongoDB Atlas connection string is correct
3. Your IP is whitelisted in MongoDB Atlas
4. Network connectivity is working

### Port Already in Use

If port 4000 is already in use, you can change it in `src/app.ts`:

```typescript
this.port = 3000; // Change to any available port
```

## License

ISC
