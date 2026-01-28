# Users SPA

A Single Page Application (SPA) built with React and React Router that consumes a Python REST API.

## Features

- ✅ React Router v7 (Declarative Mode)
- ✅ Consumes Python REST API
- ✅ Services and Custom Hooks architecture
- ✅ Navigation and Detail pages
- ✅ Authentication with Protected Routes
- ✅ Create User functionality
- ✅ TypeScript support
- ✅ Clean project structure

## Project Structure

```
src/
 ├─ pages/
 │   ├─ Home.tsx
 │   ├─ Users.tsx
 │   ├─ UserDetail.tsx
 │   ├─ Login.tsx
 │   └─ CreateUser.tsx
 ├─ components/
 │   ├─ Navbar.tsx
 │   └─ PrivateRoute.tsx
 ├─ services/
 │   └─ usersService.ts
 ├─ hooks/
 │   └─ useUsers.ts
 ├─ context/
 │   └─ AuthContext.tsx
 ├─ App.tsx
 └─ main.tsx
```

## Installation

```bash
cd users-spa
npm install
```

## Running the Application

```bash
npm run dev
```

The application will run on `http://localhost:5173`

## Backend API

Make sure your Python API is running on:
```
http://127.0.0.1:8000/users
```

Notes:
- The dev server proxies `/api` to `http://127.0.0.1:8000` to avoid CORS issues. API calls in the app use `/api/users`.
- If the backend is not running, the app falls back to bundled mock data (`src/mocks/users.json`) so the Users page still works.

## Routes

- `/` - Home page
- `/login` - Login page
- `/users` - Users list (protected)
- `/users/:id` - User detail (protected)
- `/create-user` - Create new user form (protected)

## Usage

1. Navigate to the home page
2. Click "Login" to access protected routes (use any username/password)
3. View the list of users from the API
4. Click on a user to see their details
5. Create new users using the create form

## Technologies Used

- React 18
- React Router 7
- TypeScript
- Vite
- Fetch API
