# Authentication App

A React + TypeScript authentication app that integrates with the [FreeAPI](https://freeapi.app) user endpoints to handle registration, login, and profile viewing.

## Features

- User registration and login via FreeAPI
- JWT-based auth with access and refresh tokens persisted in `localStorage`
- Protected and public route guards
- Profile page displaying user data (avatar, username, email, role)
- Toast notifications via SweetAlert2
- Fully typed with TypeScript

## Tech Stack

- **React 19** with React Compiler enabled
- **TypeScript**
- **Vite 8**
- **React Router v7**
- **Tailwind CSS v4**
- **SweetAlert2**

## Routes

| Path        | Access    | Description              |
|-------------|-----------|--------------------------|
| `/register` | Public    | Create a new account     |
| `/login`    | Public    | Log in to existing account |
| `/profile`  | Protected | View authenticated user profile |
| `*`         | —         | Redirects to `/login`    |

## Project Structure

```
src/
├── components/
│   ├── Layout.tsx       # Shared layout with Navbar and Footer
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   └── Profile.tsx
├── context/
│   └── AuthContext.tsx  # Auth state, login/logout, localStorage persistence
├── utils/
│   ├── api-calls.ts     # Fetch wrappers for GET and POST requests
│   └── toast-message.ts # SweetAlert2 toast helper
└── main.tsx             # App entry, routing, route guards
```

## Getting Started

```bash
pnpm install
pnpm dev
```

The app connects to `https://api.freeapi.app/api/v1/users` — no local backend required.
