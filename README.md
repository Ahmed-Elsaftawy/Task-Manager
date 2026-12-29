# Task Manager API

A REST API for managing tasks, built with Node.js, Express 5 and MongoDB (Mongoose).

**Live API:** https://task-manager-brown-beta-73.vercel.app

## Stack

- Node.js (ES modules), Express 5
- MongoDB with Mongoose
- express-validator for request validation

## Configuration

The deployment reads its database connection from the `MONGODB_URI` environment variable. For local development, create a `.env` file in the project root:

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
PORT=3000
```

## Run it locally

```bash
npm install
npm run dev     # nodemon, reloads on change
npm start       # plain node
```
