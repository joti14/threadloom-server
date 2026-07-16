# Threadloom Backend

This is the Express.js backend for the Threadloom E-Commerce platform. It serves the REST API and handles authentication, product management, and database operations.

## Tech Stack
- **Node.js** & **Express.js** (Server Framework)
- **TypeScript** (Static Typing)
- **MongoDB** & **Mongoose** (Database & ODM)
- **better-auth** (Authentication)
- **Zod** (Data Validation)

## Prerequisites
- Node.js (v18 or higher recommended)
- A MongoDB cluster (e.g., MongoDB Atlas)
- Google Cloud Console API keys (if you want to enable Google OAuth)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Setup:**
   Create a `.env` file in the root of the `ecommerce-backend` directory and add the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   CLIENT_ORIGIN=http://localhost:3000
   BETTER_AUTH_SECRET=generate_a_random_secret_string
   BETTER_AUTH_URL=http://localhost:5000
   
   # Optional: For Google OAuth Login
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000` (or whatever `PORT` you configured).

4. **Seed the Database (Optional):**
   If you want to populate the database with sample products, you can run:
   ```bash
   npm run seed
   ```

## Build for Production
To compile the TypeScript code into JavaScript:
```bash
npm run build
```
Then start the server:
```bash
npm start
```

## Available Scripts
- `npm run dev` - Starts the development server with live reload.
- `npm run build` - Compiles TypeScript to the `dist` directory.
- `npm start` - Runs the compiled production server.
- `npm run seed` - Runs the database seeding script.
