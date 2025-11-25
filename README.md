# URL Shortener API

A simple and efficient URL Shortener API built with Node.js, Express, PostgreSQL, and Drizzle ORM.  
Supports user authentication, generating short URLs, and redirecting to the original links.

---

## 🚀 Tech Stack
- **Node.js + Express** — Backend & routing  
- **PostgreSQL** — Database  
- **Drizzle ORM** — Type-safe DB queries  
- **JWT** — Authentication  
- **Docker + Docker Compose** — Local Postgres setup  
- **Postman** — API testing  

---

## 📦 Installation

```bash
git clone https://github.com/Bhavysinghal/URL-Shortener-API
cd URL-Shortener-API
npm install
```

Create a `.env` file:

```ini
PORT=3000
JWT_SECRET=your_secret
DB_HOST=localhost
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_db
```

Start the server:

```bash
npm start
```

---

## 🔑 Auth Routes

| Method | Endpoint  | Description         |
|--------|-----------|---------------------|
| POST   | `/signup` | Register a new user |
| POST   | `/login`  | Login and get token |

---

## 🔗 URL Routes

| Method | Endpoint        | Description                    | Auth |
|--------|------------------|--------------------------------|------|
| POST   | `/shorten`      | Create a shortened URL         | ✅   |
| GET    | `/:shortCode`   | Redirect to original URL       | ❌   |
| GET    | `/urls`         | List URLs created by the user  | ✅   |
| DELETE | `/urls/:id`     | Delete user's short URL        | ✅   |

---

## 📁 Project Structure (short)

```
db/
middlewares/
models/
routes/
services/
utils/
validation/
index.js
```

---

## 📄 License

Open-source. Free to use and modify.
