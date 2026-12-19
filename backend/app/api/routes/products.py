
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.database import crud, schemas


router = APIRouter(
    prefix="/products",
    tags=["Products"]
)


# ==========================================
# 1. CREATE A PRODUCT
# ==========================================

@router.post(
    "/",
    response_model=schemas.ProductResponse,
    status_code=status.HTTP_201_CREATED
)
def create_product(
    product: schemas.ProductCreate,
    db: Session = Depends(get_db)
):

    try:
        new_product = crud.create_product(
            db=db,
            name=product.name,
            category=product.category,
            brand=product.brand,
            description=product.description,
            model_number=product.model_number,
            gtin=product.gtin,
            attributes=product.attributes
        )

        db.commit()
        db.refresh(new_product)

        return new_product

    except Exception:
        db.rollback()
        raise


# ==========================================
# 2. GET ALL PRODUCTS
# ==========================================


@router.get(
    "/",
    response_model=list[schemas.ProductWithOffersResponse]
)
def get_products(
    limit: int = 20,
    db: Session = Depends(get_db)
):

    if limit < 1 or limit > 100:
        raise HTTPException(
            status_code=400,
            detail="Limit must be between 1 and 100"
        )

    return crud.get_products_with_offers(
        db=db,
        limit=limit
    )


# ==========================================
# 3. GET PRODUCT BY ID
# ==========================================



@router.get(
    "/{product_id}",
    response_model=schemas.ProductWithOffersResponse
)
def get_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    product = crud.get_product_with_offers(
        db=db,
        product_id=product_id
    )

    if product is None:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return product
