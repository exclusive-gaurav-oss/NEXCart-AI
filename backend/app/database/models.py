
from __future__ import annotations

from datetime import datetime, timezone
from decimal import Decimal

from sqlalchemy import (
    String,
    Integer,
    Text,
    Numeric,
    ForeignKey,
    DateTime,
    JSON,
    CheckConstraint,
    UniqueConstraint,
    Index,
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
)

from app.database.connection import Base


def utc_now():
    return datetime.now(timezone.utc)


# ==========================================
# 1. PRODUCT TABLE
# ==========================================

class Product(Base):

    __tablename__ = "products"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    name: Mapped[str] = mapped_column(
        String(250),
        nullable=False,
        index=True
    )

    brand: Mapped[str | None] = mapped_column(
        String(150),
        nullable=True,
        index=True
    )

    category: Mapped[str] = mapped_column(
        String(150),
        nullable=False,
        index=True
    )

    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )
    image_url: Mapped[str | None] = mapped_column(
    String(1000),
    nullable=True
)

    model_number: Mapped[str | None] = mapped_column(
        String(150),
        nullable=True
    )

    gtin: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True,
        index=True
    )

    attributes: Mapped[dict] = mapped_column(
        JSON,
        default=dict,
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        nullable=False
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        onupdate=utc_now,
        nullable=False
    )

    # One product can have multiple offers.
    offers: Mapped[list[Offer]] = relationship(
        back_populates="product",
        cascade="all, delete-orphan"
    )


# ==========================================
# 2. STORE TABLE
# ==========================================

class Store(Base):

    __tablename__ = "stores"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    name: Mapped[str] = mapped_column(
        String(150),
        nullable=False,
        unique=True
    )

    website_url: Mapped[str] = mapped_column(
        String(500),
        nullable=False
    )

    country_code: Mapped[str | None] = mapped_column(
        String(2),
        nullable=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        nullable=False
    )

    # One store can provide multiple offers.
    offers: Mapped[list[Offer]] = relationship(
        back_populates="store"
    )


# ==========================================
# 3. OFFER TABLE
# ==========================================

class Offer(Base):

    __tablename__ = "offers"

    __table_args__ = (
        CheckConstraint(
            "price >= 0",
            name="check_offer_price_nonnegative"
        ),
        CheckConstraint(
            "shipping_cost >= 0",
            name="check_shipping_nonnegative"
        ),
        UniqueConstraint(
            "store_id",
            "external_id",
            name="unique_store_external_product"
        ),
        Index("idx_offer_product", "product_id"),
        Index("idx_offer_store", "store_id"),
    )

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    product_id: Mapped[int] = mapped_column(
        ForeignKey("products.id", ondelete="CASCADE"),
        nullable=False
    )

    store_id: Mapped[int] = mapped_column(
        ForeignKey("stores.id", ondelete="CASCADE"),
        nullable=False
    )

    external_id: Mapped[str | None] = mapped_column(
        String(200),
        nullable=True
    )

    seller_name: Mapped[str | None] = mapped_column(
        String(200),
        nullable=True
    )

    product_url: Mapped[str] = mapped_column(
        String(1000),
        nullable=False
    )

    price: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        nullable=False
    )

    currency: Mapped[str] = mapped_column(
        String(3),
        nullable=False
    )

    shipping_cost: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        default=Decimal("0.00"),
        nullable=False
    )

    availability: Mapped[str] = mapped_column(
        String(50),
        default="unknown",
        nullable=False
    )

    condition: Mapped[str] = mapped_column(
        String(50),
        default="new",
        nullable=False
    )

    last_checked_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        nullable=False
    )

    # Relationships
    product: Mapped[Product] = relationship(
        back_populates="offers"
    )

    store: Mapped[Store] = relationship(
        back_populates="offers"
    )

    price_history: Mapped[list[PriceHistory]] = relationship(
        back_populates="offer",
        cascade="all, delete-orphan"
    )


# ==========================================
# 4. PRICE HISTORY TABLE
# ==========================================

class PriceHistory(Base):

    __tablename__ = "price_history"

    __table_args__ = (
        CheckConstraint(
            "price >= 0",
            name="check_history_price_nonnegative"
        ),
        Index("idx_history_offer_date", "offer_id", "checked_at"),
    )

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    offer_id: Mapped[int] = mapped_column(
        ForeignKey("offers.id", ondelete="CASCADE"),
        nullable=False
    )

    price: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        nullable=False
    )

    currency: Mapped[str] = mapped_column(
        String(3),
        nullable=False
    )

    shipping_cost: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        default=Decimal("0.00"),
        nullable=False
    )

    checked_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        nullable=False
    )

    offer: Mapped[Offer] = relationship(
        back_populates="price_history"
    )
