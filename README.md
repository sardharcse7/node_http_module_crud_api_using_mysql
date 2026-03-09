# Node HTTP Module CRUD API Using MySQL

A RESTful CRUD API built using Node.js core `http` module (no Express) with MySQL as the database.

## Tech Stack

- **Runtime:** Node.js
- **Server:** Node.js `http` module (no framework)
- **Database:** MySQL
- **Driver:** mysql2

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MySQL](https://www.mysql.com/) server running locally

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd node_http_module_crud_api_using_mysql
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up the database

Create a MySQL database named `node_crud` and a `users` table:

```sql
CREATE DATABASE IF NOT EXISTS node_crud;

USE node_crud;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL
);
```

### 4. Configure database connection

Update the connection details in `server.js` if they differ from the defaults:

| Field    | Default     |
|----------|-------------|
| host     | `127.0.0.1` |
| user     | `root`       |
| password | *(empty)*    |
| database | `node_crud`  |

### 5. Start the server

```bash
node server.js
```

The server runs at **http://localhost:3000**.

## API Endpoints

| Method | Endpoint      | Description      | Request Body              |
|--------|---------------|------------------|---------------------------|
| GET    | `/users`      | Get all users    | —                         |
| POST   | `/users`      | Create a user    | `{ "name", "email" }`     |
| PUT    | `/users/:id`  | Update a user    | `{ "name", "email" }`     |
| DELETE | `/users/:id`  | Delete a user    | —                         |

### Example Requests

**Get all users:**

```bash
curl http://localhost:3000/users
```

**Create a user:**

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Sardhar", "email": "sardhar@gmail.com"}'
```

**Update a user:**

```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Sardhar Naina", "email": "sardhar.naina@gmail.com"}'
```

**Delete a user:**

```bash
curl -X DELETE http://localhost:3000/users/1
```

## Project Structure

```
node_http_module_crud_api_using_mysql/
├── server.js       # HTTP server, routing, and MySQL queries
├── package.json
└── .gitignore
```

## How It Works

This project demonstrates building a REST API **without any framework**. The native `http.createServer` handles incoming requests, URL parsing is done with the `url` module, and request bodies are collected manually from the stream chunks. All database operations use parameterized queries via `mysql2` to prevent SQL injection.

## License

ISC
