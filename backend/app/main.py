from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1 import health, items

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="TEST1 API",
    openapi_url=f"{settings.API_V1_PREFIX}/openapi.json",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router, prefix=settings.API_V1_PREFIX, tags=["health"])
app.include_router(items.router, prefix=settings.API_V1_PREFIX, tags=["items"])


@app.get("/")
async def root():
    return {
        "message": "Welcome to TEST1 API",
        "docs": "/docs",
        "version": settings.VERSION,
    }


@app.on_event("startup")
async def startup_event():
    """Run on application startup"""
    print(f"Starting {settings.PROJECT_NAME} v{settings.VERSION}")


@app.on_event("shutdown")
async def shutdown_event():
    """Run on application shutdown"""
    print(f"Shutting down {settings.PROJECT_NAME}")
