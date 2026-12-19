
from fastapi import APIRouter

from app.api.routes import health, products, search


api_router = APIRouter()

api_router.include_router(
    health.router,
    tags=["Health"]
)

api_router.include_router(
    products.router
)

api_router.include_router(
    search.router
)
