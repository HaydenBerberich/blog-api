# Blog API

A full-stack blogging application with separate reader and author interfaces, a REST API, and a PostgreSQL database. Readers can browse published posts and leave comments, while authors can create, edit, publish, and manage posts.

## Live applications

- **Reader application:** https://blog-api-client-peach.vercel.app/
- **Author dashboard:** https://blog-api-admin-ruby.vercel.app/
- **API:** https://blog-api-n8j9.onrender.com

## Features

### Readers
- Create an account and log in.
- Browse published blog posts.
- Read individual posts.
- Add comments to posts.
- Edit or delete their own comments.

### Authors
- Log in through the author dashboard.
- Create, edit, and delete posts.
- Publish and unpublish posts.
- Manage comments.

### API and security
- RESTful API built with Express.
- PostgreSQL database managed with Prisma ORM.
- Password hashing with bcrypt.
- JWT-based authentication.
- Middleware for token verification and author-only actions.
- CORS configuration for the deployed reader and author applications.

## Tech stack

| Area | Technologies |
|---|---|
| Frontend | React, React Router, Vite |
| Backend | Node.js, Express |
| Database | PostgreSQL, Neon |
| ORM | Prisma |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| Deployment | Vercel (frontends), Render (API) |

## Project structure

```text
blog-api/
├── admin/                 # Author dashboard
├── client/                # Reader-facing application
└── server/
    ├── controllers/       # Request handlers
    ├── lib/               # Prisma client and database adapter
    ├── middleware/        # Authentication and authorization
    ├── prisma/            # Prisma schema and migrations
    ├── routes/            # Express routers
    ├── app.js             # Express application
    └── package.json
```

## Running locally

### Prerequisites

- Node.js and npm
- A PostgreSQL database
- A JWT secret

### 1. Clone the repository

```bash
git clone https://github.com/HaydenBerberich/blog-api.git
cd blog-api
```

### 2. Configure the backend

Create a `.env` file in the `server/` directory:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_long_random_secret"
JWT_EXPIRES_IN="1h"
CLIENT_URL="http://localhost:5173"
ADMIN_URL="http://localhost:5174"
```

Use the actual local ports configured by Vite if they differ from these examples. Do not commit your `.env` file or expose database credentials.

Install dependencies and generate the Prisma client:

```bash
cd server
npm install
npx prisma generate
```

Apply the database migrations:

```bash
npx prisma migrate deploy
```

For local schema development, use `npx prisma migrate dev --name init` when creating your initial migration.

Start the API:

```bash
npm start
```

The API uses `PORT` when provided by the hosting environment and otherwise defaults to port `3000`.

### 3. Configure and run the reader application

In a new terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL="http://localhost:3000"
```

Start the Vite development server:

```bash
npm run dev
```

### 4. Configure and run the author dashboard

In another terminal:

```bash
cd admin
npm install
```

Create `admin/.env`:

```env
VITE_API_URL="http://localhost:3000"
```

Start the development server:

```bash
npm run dev
```

Vite may choose another available port if its default port is already in use. If so, update the backend's `CLIENT_URL` or `ADMIN_URL` to match the actual frontend origin.

## API endpoints

All endpoints are relative to the API base URL.

### Users

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/users/sign-up` | Public | Register a reader account |
| POST | `/users/login` | Public | Log in as a reader |
| POST | `/users/admin/login` | Public | Log in as an author |
| GET | `/users/me` | Authenticated | Get the current user |

Sign-up and login requests accept JSON with `username` and `password`. Successful login responses include a JWT. Send it on protected requests using the `Authorization: Bearer <token>` header.

### Posts

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/posts` | Public | Get all posts |
| GET | `/posts/published` | Public | Get published posts |
| GET | `/posts/:id` | Public | Get a post by ID |
| POST | `/posts` | Author | Create a post |
| PATCH | `/posts/:id` | Author | Edit a post |
| PATCH | `/posts/:id/publish` | Author | Toggle published status |
| DELETE | `/posts/:id` | Author | Delete a post |

Create and edit requests accept JSON fields such as `title` and `text`.

### Comments

Comments are nested under posts for reading and creation.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/posts/:postId/comments` | Public | Get comments for a post |
| POST | `/posts/:postId/comments` | Authenticated | Add a comment |
| GET | `/posts/:postId/comments/:id` | Public | Get a comment |
| PATCH | `/posts/:postId/comments/:id` | Authenticated | Edit a comment |
| DELETE | `/posts/:postId/comments/:id` | Authenticated | Delete a comment |

Comment creation and editing accept a JSON `text` field. Users can manage their own comments; authors have moderation permissions in the comment controller.

## Author accounts

Newly registered accounts are readers by default. Author access is controlled by the `author` field on the user record. An existing account must be granted author status in the database before it can use the author login and author-only endpoints.

## Deployment

The project is deployed as three services:

- **API:** Render web service using the `server/` directory as its root.
- **Reader app:** Vercel project using the `client/` directory.
- **Author dashboard:** Vercel project using the `admin/` directory.

Configure the backend environment variables in Render: `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, and `ADMIN_URL`. Set `VITE_API_URL` in both Vercel projects to the deployed API URL, then redeploy the frontends after changing it.

