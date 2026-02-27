# MERN Stock Dashboard (UI + Backend Connected)

This project contains:

- `backend`: Express + MongoDB + JWT auth + Twelve Data stock APIs
- `frontend`: React + Vite dashboard UI connected to backend APIs

## 1) Backend setup

```powershell
cd backend
npm install
```

Create `backend/.env` (or update existing one):

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/stockdb
JWT_SECRET=replace_with_a_strong_secret
TWELVE_DATA_API_KEY=replace_with_twelve_data_key
CLIENT_URL=http://localhost:5173
```

Run backend:

```powershell
npm run dev
```

Backend base URL: `http://localhost:5000/api`
Health check: `http://localhost:5000/api/health`

## 2) Frontend setup

```powershell
cd ../frontend
npm install
```

Check `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Run frontend:

```powershell
npm run dev
```

Frontend URL: `http://localhost:5173`

## 3) Default flow

1. Sign up (user or admin)
2. Login
3. Search stocks and add to watchlist
4. Open stock details and place buy/sell requests
5. Admin can approve/reject requests in Admin Panel
