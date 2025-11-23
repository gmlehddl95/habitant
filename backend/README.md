# Habitant Backend API

Backend API for the Habitant habit tracking mobile application.

## Tech Stack

- Node.js + Express
- TypeScript
- PostgreSQL
- JWT Authentication
- Google OAuth

## Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
- Set `DATABASE_URL` to your Railway PostgreSQL connection string
- Set `JWT_SECRET` and `JWT_REFRESH_SECRET` to random secure strings
- Configure Google OAuth credentials (optional)

4. Run database migration:
```bash
npm run build
npm run migrate
```

5. Start development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/google` - Google OAuth login

### Habits (Protected)
- `GET /api/habits` - Get user's habits
- `POST /api/habits` - Create habit
- `PUT /api/habits/:id` - Update habit
- `DELETE /api/habits/:id` - Delete habit
- `POST /api/habits/sync` - Bulk sync habits

## Deployment to Railway

1. Push code to GitHub
2. Connect repository to Railway
3. Add PostgreSQL database
4. Set environment variables
5. Deploy!

## Environment Variables

See `.env.example` for required variables.
