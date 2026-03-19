# TEST1

A full-stack application built with Next.js, FastAPI, PostgreSQL, and Docker.

## Tech Stack

- **Frontend**: Next.js 14 (React, TypeScript)
- **Backend**: FastAPI (Python 3.11)
- **Database**: PostgreSQL 15
- **Containerization**: Docker & Docker Compose

## Project Structure

```
.
├── frontend/           # Next.js application
│   ├── src/
│   │   ├── app/       # App router pages
│   │   └── components/ # React components
│   ├── public/        # Static assets
│   └── package.json
├── backend/           # FastAPI application
│   ├── app/
│   │   ├── api/       # API routes
│   │   ├── core/      # Core configuration
│   │   ├── models/    # Database models
│   │   └── main.py    # Application entry point
│   └── requirements.txt
├── docker-compose.yml # Docker orchestration
└── .env.example       # Environment variables template
```

## Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

## Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TEST1
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

3. **Start the application with Docker**
   ```bash
   docker-compose up --build
   ```

4. **Access the applications**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## Local Development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Environment Variables

See `.env.example` for required environment variables.

## API Documentation

FastAPI provides automatic interactive API documentation:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Docker Commands

```bash
# Start services
docker-compose up

# Start in detached mode
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose up --build
```

## Database Migrations

```bash
# Run migrations (inside backend container)
docker-compose exec backend alembic upgrade head

# Create new migration
docker-compose exec backend alembic revision --autogenerate -m "migration message"
```

## Testing

### Frontend
```bash
cd frontend
npm test
```

### Backend
```bash
cd backend
pytest
```

## Production Deployment

1. Update environment variables for production
2. Set `NODE_ENV=production` and appropriate database credentials
3. Use production-grade WSGI server (Gunicorn) for FastAPI
4. Enable SSL/TLS
5. Set up proper logging and monitoring

## License

MIT
