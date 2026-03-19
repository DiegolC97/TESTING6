# TEST1 Backend

This is the FastAPI backend for the TEST1 application.

## Tech Stack

- FastAPI
- Python 3.11
- PostgreSQL
- SQLAlchemy
- Alembic (migrations)

## Getting Started

### Development

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload
```

Open [http://localhost:8000/docs](http://localhost:8000/docs) for API documentation.

## Project Structure

```
app/
├── api/              # API routes
│   └── v1/          # API version 1
├── core/            # Core configuration
│   ├── config.py    # Settings
│   └── database.py  # Database connection
├── models/          # SQLAlchemy models
├── schemas/         # Pydantic schemas
└── main.py          # Application entry point
```

## Database Migrations

```bash
# Create a new migration
alembic revision --autogenerate -m "description"

# Run migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

## API Endpoints

- `GET /` - Root endpoint
- `GET /api/v1/health` - Health check
- `GET /api/v1/items` - List items
- `POST /api/v1/items` - Create item
- `GET /api/v1/items/{id}` - Get item
- `PUT /api/v1/items/{id}` - Update item
- `DELETE /api/v1/items/{id}` - Delete item

## Testing

```bash
pytest
```

## Environment Variables

Create a `.env` file:

```
DATABASE_URL=postgresql://user:password@localhost:5432/test1_db
SECRET_KEY=your-secret-key
```
