# Pinvent - Backend

This repository contains the backend for the Pinvent inventory application (Express + MongoDB).

## Contents

- `backend/` — Express API, models, controllers, routes, and utilities.

## Quick Start

1. Install dependencies

```bash
cd backend
npm install
```

2. Create a `.env` file in `backend/` with the following variables:

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — secret for signing JWTs
- `EMAIL_USER` — email address used to send reset emails
- `EMAIL_PASS` — email account password (or app password)
- `FRONTEND_URL` — frontend base URL (used in reset links)
- `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — Cloudinary credentials for image uploads
- `PORT` — optional, defaults to `5000`

3. Run the server

```bash
npm run backend
# or
npm start
```

Server entry: `backend/server.js`.

## Available Scripts

- `npm start` — run `node server.js`
- `npm run backend` — run `nodemon server.js` (development)

## API Overview

Base path: `/api`

Users (`/api/users`)
- `POST /register` — register a new user (body: `name`, `email`, `password`)
- `POST /login` — login (body: `email`, `password`) — returns HTTP-only cookie and JSON token
- `GET /logout` — clear auth cookie
- `GET /getuser` — protected — returns current user info
- `GET /loggedin` — returns boolean login status
- `PATCH /updateuser` — protected — update profile fields
- `PATCH /changepassword` — protected — change password
- `POST /forgotpassword` — request password reset (body: `email`)
- `PUT /resetpassword/:resetToken` — reset password (body: `password`)

Products (`/api/products`) — all routes are protected
- `POST /` — create product (multipart form-data; field `image` for upload)
- `GET /` — list user's products
- `GET /:id` — get single product
- `PATCH /:id` — update product (image optional)
- `DELETE /:id` — delete product

Notes:
- File uploads are handled by `multer` and temporarily stored in `backend/uploads/`, then uploaded to Cloudinary.
- Password reset tokens are saved in the `Token` model and emails are sent via the utility in `backend/utils/sendEmail.js`.

## Models

- `User` — `backend/models/userModel.js`
- `Product` — `backend/models/productModel.js`
- `Token` — `backend/models/tokenModel.js`

## Environment & Deployment Tips

- Ensure all environment variables are set in production.
- If using Cloudinary, confirm `cloudinary.config(...)` is run (add config in an initialization file or `server.js`).
- Set `NODE_ENV=production` in production to hide stack traces from error responses.

## Testing

- Use Postman or similar to exercise endpoints. Authenticate via `POST /api/users/login` and send the returned cookie.

## Contact / Next Steps

- If you want, I can: add a `.env.example`, add Cloudinary initialization in `server.js`, or generate API documentation (OpenAPI). Tell me which to do next.
# Pinvent