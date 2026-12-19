
from decimal import Decimal

from app.database.connection import SessionLocal
from app.database import crud
from app.database.models import Offer, Product, Store


db = SessionLocal()

try:
    # Start one transaction for all three records.
    with db.begin():

        # 1. Reuse or create the test product.
        product = db.query(Product).filter(
            Product.model_number == "MBA-M4"
        ).first()

        if product is None:
            product = crud.create_product(
                db=db,
                name="MacBook Air M4",
                brand="Apple",
                category="Laptop",
                description="Apple laptop with M4 chip",
                model_number="MBA-M4",
                attributes={
                    "ram": "16GB",
                    "storage": "512GB SSD",
                    "processor": "Apple M4"
                }
            )

        # 2. Reuse or register the test store.
        store = db.query(Store).filter(
            Store.name == "Amazon India Test"
        ).first()

        if store is None:
            store = crud.create_store(
                db=db,
                name="Amazon India Test",
                website_url="https://www.amazon.in",
                country_code="IN"
            )

        # 3. Reuse or create the product offer.
        offer = db.query(Offer).filter(
            Offer.product_id == product.id,
            Offer.store_id == store.id,
            Offer.product_url == "https://www.amazon.in/",
            Offer.seller_name == "Test Seller",
        ).first()

        if offer is None:
            offer = crud.create_offer(
                db=db,
                product_id=product.id,
                store_id=store.id,
                product_url="https://www.amazon.in/",
                price=Decimal("99900.00"),
                currency="INR",
                seller_name="Test Seller",
                shipping_cost=Decimal("0.00"),
                availability="in_stock"
            )

    print("\nPRODUCT CREATED SUCCESSFULLY")
    print("Product ID:", product.id)
    print("Product:", product.name)

    print("\nSTORE CREATED SUCCESSFULLY")
    print("Store:", store.name)

    print("\nOFFER CREATED SUCCESSFULLY")
    print("Price:", offer.price, offer.currency)

    # 4. Retrieve the product and its offers.
    saved_product = crud.get_product(db, product.id)
    saved_offers = crud.get_product_offers(db, product.id)

    print("\nDATABASE RETRIEVAL TEST")
    print("Retrieved:", saved_product.name)

    for saved_offer in saved_offers:
        print(
            "Offer:",
            saved_offer.price,
            saved_offer.currency,
            "Store ID:",
            saved_offer.store_id
        )

except Exception:
    db.rollback()
    raise

finally:
    db.close()
