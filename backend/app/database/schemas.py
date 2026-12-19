
from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


# ==========================================
# 1. PRODUCT SCHEMAS
# ==========================================

class ProductBase(BaseModel):

    name: str = Field(
        min_length=1,
        max_length=250
    )

    brand: str | None = Field(
        default=None,
        max_length=150
    )

    category: str = Field(
        min_length=1,
        max_length=150
    )

    description: str | None = None

    model_number: str | None = None

    gtin: str | None = None

    attributes: dict = Field(
        default_factory=dict
    )


class ProductCreate(ProductBase):
    pass


class ProductResponse(ProductBase):

    id: int

    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


# ==========================================
# 2. STORE SCHEMAS
# ==========================================

class StoreBase(BaseModel):

    name: str = Field(
        min_length=1,
        max_length=150
    )

    website_url: str = Field(
        min_length=1,
        max_length=500
    )

    country_code: str | None = Field(
        default=None,
        min_length=2,
        max_length=2
    )


class StoreCreate(StoreBase):
    pass


class StoreResponse(StoreBase):

    id: int

    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


# ==========================================
# 3. OFFER SCHEMAS
# ==========================================

class OfferBase(BaseModel):

    product_id: int = Field(gt=0)

    store_id: int = Field(gt=0)

    product_url: str = Field(
        min_length=1,
        max_length=1000
    )

    price: Decimal = Field(ge=0)

    currency: str = Field(
        min_length=3,
        max_length=3
    )

    external_id: str | None = None

    seller_name: str | None = None

    shipping_cost: Decimal = Field(
        default=Decimal("0.00"),
        ge=0
    )

    availability: str = "unknown"

    condition: str = "new"


class OfferCreate(OfferBase):
    pass


class OfferResponse(OfferBase):

    id: int

    last_checked_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )

# ==========================================
# 4. NESTED OFFER AND PRODUCT SCHEMAS
# ==========================================

class OfferWithStoreResponse(OfferResponse):

    store: StoreResponse


class ProductWithOffersResponse(ProductResponse):

    offers: list[OfferWithStoreResponse] = Field(
        default_factory=list
    )
