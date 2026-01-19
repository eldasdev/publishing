from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .database.session import engine
from .database.base import Base
from .routers import auth, publications, authors, collections, admin

# Create database tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Academic Publishing Platform",
    description="Professional publishing platform for academic and business content",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(publications.router, prefix="/api/publications", tags=["Publications"])
app.include_router(authors.router, prefix="/api/authors", tags=["Authors"])
app.include_router(collections.router, prefix="/api/collections", tags=["Collections"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Academic Publishing Platform"}