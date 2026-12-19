
from decimal import Decimal

from sqlalchemy.orm import Session, selectinload

from app.database.models import Product, Store, Offer


# ==========================================
# 1. CREATE PRODUCT
# ==========================================

def create_product(
    db: Session,
    name: str,
    category: str,
    brand: str | None = None,
    description: str | None = None,
    model_number: str | None = None,
    gtin: str | None = None,
    attributes: dict | None = None,
):
    product = Product(
        name=name,
        category=category,
        brand=brand,
        description=description,
        model_number=model_number,
        gtin=gtin,
        attributes=attributes or {},
    )

    db.add(product)
    db.flush()

    return product


# ==========================================
# 2. CREATE STORE
# ==========================================

def create_store(
    db: Session,
    name: str,
    website_url: str,
    country_code: str | None = None,
):
    store = Store(
        name=name,
        website_url=website_url,
        country_code=country_code,
    )

    db.add(store)
    db.flush()

    return store


# ==========================================
# 3. CREATE OFFER
# ==========================================

def create_offer(
    db: Session,
    product_id: int,
    store_id: int,
    product_url: str,
    price: Decimal,
    currency: str,
    external_id: str | None = None,
    seller_name: str | None = None,
    shipping_cost: Decimal = Decimal("0.00"),
    availability: str = "unknown",
    condition: str = "new",
):
    offer = Offer(
        product_id=product_id,
        store_id=store_id,
        product_url=product_url,
        price=price,
        currency=currency.upper(),
        external_id=external_id,
        seller_name=seller_name,
        shipping_cost=shipping_cost,
        availability=availability,
        condition=condition,
    )

    db.add(offer)
    db.flush()

    return offer


# ==========================================
# 4. RETRIEVE PRODUCT
# ==========================================

def get_product(db: Session, product_id: int):
    return db.query(Product).filter(
        Product.id == product_id
    ).first()


# ==========================================
# 5. RETRIEVE ALL PRODUCTS
# ==========================================

def get_products(db: Session, limit: int = 20):
    return db.query(Product).limit(limit).all()


# ==========================================
# 6. RETRIEVE PRODUCT OFFERS
# ==========================================

def get_product_offers(db: Session, product_id: int):
    return db.query(Offer).filter(
        Offer.product_id == product_id
    ).all()


# ==========================================
# 7. RETRIEVE PRODUCTS WITH OFFERS AND STORES
# ==========================================

def get_products_with_offers(db: Session, limit: int = 20):

    return (
        db.query(Product)
        .options(
            selectinload(Product.offers)
            .selectinload(Offer.store)
        )
        .limit(limit)
        .all()
    )


# ==========================================
# 8. RETRIEVE ONE PRODUCT WITH OFFERS
# ==========================================

def get_product_with_offers(db: Session, product_id: int):

    return (
        db.query(Product)
        .options(
            selectinload(Product.offers)
            .selectinload(Offer.store)
        )
        .filter(Product.id == product_id)
        .first()
    )
