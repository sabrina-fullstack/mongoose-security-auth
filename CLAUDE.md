# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Langue

Toujours répondre en français dans ce dépôt.

## Project

Secure REST API for user authentication, built with Node.js, TypeScript, Express 5, and MongoDB (Mongoose). See README.md for the feature list in French.

## Commands

- Run the dev server: `npm run dev` (uses `tsx` to run `app.ts` directly, no build step)
- There is no build, lint, or test script configured yet (`npm test` is a placeholder that exits with an error).

## Environment

Requires a `.env` file (gitignored) with:
- `MONGO_URI` — MongoDB Atlas connection string
- `JWT_SECRET` — secret used to sign/verify JWTs
- `PORT` — server port (defaults to 3000 if unset)

## Architecture

Layered Model / Controller / Routes / Middleware, ESM throughout (`"type": "module"` in package.json — relative imports use explicit `.js` extensions even in `.ts` source, per Node's `nodenext` module resolution).

- `app.ts` — entry point: connects Mongoose, mounts `express.json()`, mounts `userRoutes` at `/api/users`, starts the server.
- `models/UserModel.ts` — Mongoose `User` schema (`email` unique/lowercase/trim, `password` min length 6). A `pre('save')` hook hashes `password` with bcrypt (cost 10) whenever it's modified — controllers never hash passwords themselves.
- `controllers/userController.ts` — `register`, `login`, `getMe`. `login` compares via `bcrypt.compare` and issues a JWT (`{ userId }`, 1h expiry) signed with `JWT_SECRET`. `getMe` reads `req.userId` (set by the auth middleware) and returns the user minus `password`.
- `middleware/authMiddleware.ts` — `auth` middleware: expects `Authorization: Bearer <token>`, verifies it with `JWT_SECRET`, and sets `req.userId` before calling `next()`.
- `types/express.d.ts` — augments Express's `Request` type with `userId?: string` so the middleware/controllers can use it without casts.
- `routes/userRoutes.ts` — wires `POST /register`, `POST /login` (public) and `GET /me` (behind `auth`) under the `/api/users` prefix.

To add a protected route, add `auth` as middleware in `routes/userRoutes.ts` and read `req.userId` in the controller.
