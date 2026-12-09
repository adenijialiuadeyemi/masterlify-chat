# Masterlify Chat

A real-time chat application with authentication, live messaging, online presence, and conversation rooms. Built with React, TypeScript, Socket.io, Express, PostgreSQL, and Prisma.

![Masterlify Chat Preview](./docs/preview.png)

**Live demo:** [masterlify-chat.onrender.com](https://masterlify-chat.onrender.com)

## Features

- Email and password authentication with Better Auth
- Real-time messaging with Socket.io
- Online and offline presence tracking
- One-to-one conversation rooms with message history
- Protected routes for authenticated users only

## Tech Stack

- **Frontend:** React, TypeScript, Vite, React Router, Zustand, Axios
- **Backend:** Node.js, Express, TypeScript, Socket.io, Better Auth, Prisma
- **Database:** PostgreSQL
- **Image uploads:** Cloudinary

## Getting Started

### Prerequisites

- Node.js 20 or later
- pnpm
- A PostgreSQL database

### Installation

```bash
git clone https://github.com/adenijialiuadeyemi/masterlify-chat.git
cd masterlify-chat
```

**Backend**

```bash
cd backend
pnpm install
```

Create a `.env` file in the `backend` folder:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/masterlify
BETTER_AUTH_SECRET=your-secret-key
BETTER_AUTH_URL=http://localhost:3000
ORIGIN=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Run migrations and start the server:

```bash
pnpm prisma migrate dev
pnpm dev
```

**Frontend**

In a new terminal:

```bash
cd frontend
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Location | Command | Description |
|----------|---------|-------------|
| Backend | `pnpm dev` | Start the server in development mode |
| Backend | `pnpm build` | Generate Prisma client and compile TypeScript |
| Backend | `pnpm start` | Run the server |
| Frontend | `pnpm dev` | Start the Vite dev server |
| Frontend | `pnpm build` | Create a production build |

## Deployment

The app is deployed on Render as a single web service. The Express server serves both the API and the built frontend.

- **Build command:** `pnpm install && pnpm --dir ../frontend install && pnpm run build`
- **Start command:** `pnpm start`

Set the same environment variables in the Render dashboard, with `ORIGIN` and `BETTER_AUTH_URL` set to your deployed URL.

## Author

**Adeniji Aliu Adeyemi**
Senior Software Engineer

- Portfolio: [adeniji-aliu-portfolio.vercel.app](https://adeniji-aliu-portfolio.vercel.app)
- LinkedIn: [linkedin.com/in/AdenijiAliuAde1](https://linkedin.com/in/AdenijiAliuAde1)
- Email: adenijialiuadeyemi@gmail.com