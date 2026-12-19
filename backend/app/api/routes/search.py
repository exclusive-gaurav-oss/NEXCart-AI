
from fastapi import APIRouter, HTTPException, Query

from app.services.shopping_search import search_shopping_products

router = APIRouter(
    prefix="/search",
    tags=["Shopping Search"]
)


@router.get("/")
def search_products(
    q: str = Query(..., min_length=2, description="Product search query"),
    min_price: int | None = Query(None, ge=0),
    max_price: int | None = Query(None, ge=0),
    country: str = Query("in", min_length=2, max_length=2),
):
    if min_price is not None and max_price is not None:
        if min_price > max_price:
            raise HTTPException(
                status_code=400,
                detail="Minimum price cannot exceed maximum price."
            )

    try:
        return search_shopping_products(
            query=q,
            min_price=min_price,
            max_price=max_price,
            country=country,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc)
        )

    except RuntimeError as exc:
        raise HTTPException(
            status_code=502,
            detail=str(exc)
        )
