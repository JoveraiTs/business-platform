# Business Platform (Express + React + MongoDB)

This project provides:

- User registration and login
- JWT authentication
- Protected dashboard route
- React frontend with login/register/dashboard pages

## Project Structure

- `backend`: Express API + MongoDB
- `frontend`: React app (Vite)

## 1) Backend Setup

```bash
cd backend
cp .env.example .env
```

Update `.env` values:

- `MONGODB_URI`
- `JWT_SECRET`
- `CORS_ORIGIN`

Run backend:

```bash
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

## 2) Frontend Setup

```bash
cd frontend
cp .env.example .env
```

Update `.env`:

- `VITE_API_URL=http://localhost:5000/api`

Run frontend:

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard/summary`
- `GET /api/health`

## Coolify Deployment

### Backend App

- Build Pack: Nixpacks
- Install Command: `npm install`
- Build Command: (leave empty)
- Start Command: `npm start`
- Set environment variables from `backend/.env.example`

### Frontend App

- Build Pack: Nixpacks
- Install Command: `npm install`
- Build Command: `npm run build`
- Start Command: (leave empty)
- Publish Directory: `dist`
- Env: `VITE_API_URL=https://api.your-domain.com/api`

### MongoDB Service in Coolify

- Create MongoDB service
- Copy connection string to backend `MONGODB_URI`

## Notes

- For production, use a long random `JWT_SECRET`.
- Restrict CORS to your frontend domain.
- Enable HTTPS for both frontend and backend domains in Coolify.
