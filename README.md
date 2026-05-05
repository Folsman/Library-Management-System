# 📚 School Library Management API

A RESTful API for managing a school library system built with Node.js, Express.js, and MongoDB.

---

## 🛠 Tech Stack

- **Node.js** — JavaScript runtime
- **Express.js** — Web framework
- **MongoDB** — NoSQL Database
- **Mongoose** — MongoDB object modeling

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd library-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create your `.env` file in the root folder
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/library-system
```

### 4. Make sure MongoDB is running on your machine
```bash
# On Mac
brew services start mongodb-community

# On Windows — start from Services or run:
mongod
```

### 5. Start the server
```bash
node server.js
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server is running on http://localhost:3000
```

---

## 📁 Project Structure

```
/library-system
  /config
    db.js               ← MongoDB connection
  /models
    Author.js           ← Author schema
    Book.js             ← Book schema (with borrow logic fields)
    Student.js          ← Student schema
    LibraryAttendant.js ← Staff schema
  /controllers
    authorController.js
    bookController.js   ← Includes borrow & return logic
    studentController.js
    attendantController.js
  /routes
    authorRoutes.js
    bookRoutes.js
    studentRoutes.js
    attendantRoutes.js
  .env
  server.js             ← Entry point
  package.json
  README.md
```

---

## 📖 API Documentation

### Base URL
```
http://localhost:3000
```

---

### 👤 Authors

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/authors` | Create an author |
| GET | `/authors` | Get all authors |
| GET | `/authors/:id` | Get one author |
| PUT | `/authors/:id` | Update author |
| DELETE | `/authors/:id` | Delete author |

**POST /authors — Request Body:**
```json
{
  "name": "Chinua Achebe",
  "bio": "Nigerian novelist and poet"
}
```

---

### 📗 Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/books` | Create a book |
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get one book (with full details) |
| PUT | `/books/:id` | Update book |
| DELETE | `/books/:id` | Delete book |
| POST | `/books/:id/borrow` | Borrow a book |
| POST | `/books/:id/return` | Return a book |

**POST /books — Request Body:**
```json
{
  "title": "Things Fall Apart",
  "isbn": "978-0-385-47454-2",
  "authors": ["<authorId>"]
}
```

**POST /books/:id/borrow — Request Body:**
```json
{
  "studentId": "<studentId>",
  "attendantId": "<attendantId>",
  "returnDate": "2026-04-30"
}
```

**GET /books/:id — Response when book is OUT:**
```json
{
  "success": true,
  "data": {
    "title": "Things Fall Apart",
    "status": "OUT",
    "authors": [{ "name": "Chinua Achebe", "bio": "..." }],
    "borrowedBy": { "name": "John Doe", "studentId": "STU001" },
    "issuedBy": { "name": "Jane Smith", "staffId": "STF001" },
    "returnDate": "2026-04-30T00:00:00.000Z"
  },
  "isOverdue": false
}
```

---

### 🎓 Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/students` | Create a student |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get one student |

**POST /students — Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@school.edu",
  "studentId": "STU001"
}
```

---

### 🧑‍💼 Library Attendants

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/attendants` | Create an attendant |
| GET | `/attendants` | Get all attendants |

**POST /attendants — Request Body:**
```json
{
  "name": "Jane Smith",
  "staffId": "STF001"
}
```

---

## 🔄 Borrow & Return Flow

```
1. Create an Author       → POST /authors
2. Create a Book          → POST /books  (use author's _id)
3. Create a Student       → POST /students
4. Create an Attendant    → POST /attendants
5. Borrow the book        → POST /books/:id/borrow
6. Return the book        → POST /books/:id/return
```

---

## ✅ Business Rules

- A book with status "IN" can be borrowed
- A book with status "OUT" cannot be borrowed again until returned
- When a book is returned, borrowedBy, issuedBy, and returnDate are all cleared
- Fetching a book that is "OUT" shows full student and attendant details

---

## 🌟 Bonus Features Implemented

- ✅ Overdue check — isOverdue: true when a book is past its return date
- ✅ Duplicate ISBN prevention (unique constraint on ISBN field)
- ✅ Validation on all required fields with helpful error messages
- ✅ 404 handler for unknown routes
