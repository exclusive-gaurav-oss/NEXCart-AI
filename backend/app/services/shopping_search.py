
import httpx

from app.config import SERPAPI_API_KEY


SERPAPI_URL = "https://serpapi.com/search"


def search_shopping_products(
    query: str,
    min_price: int | None = None,
    max_price: int | None = None,
    country: str = "in",
):
    """
    Search Google Shopping through SerpApi.
    Returns normalized product listings.
    """

    if not SERPAPI_API_KEY:
        raise RuntimeError("SerpApi API key is not configured.")

    if not query or not query.strip():
        raise ValueError("Search query cannot be empty.")

    params = {
        "engine": "google_shopping",
        "q": query.strip(),
        "api_key": SERPAPI_API_KEY,
        "gl": country.lower(),
        "hl": "en",
    }

    
    try:
        response = httpx.get(
            SERPAPI_URL,
            params=params,
            timeout=45.0,
        )

        response.raise_for_status()
        data = response.json()

    except httpx.TimeoutException as exc:
        raise RuntimeError(
            "Shopping search timed out while contacting SerpApi."
        ) from exc

    except httpx.HTTPStatusError as exc:
        try:
            error_data = exc.response.json()
            error_message = error_data.get(
                "error",
                exc.response.text
            )
        except ValueError:
            error_message = exc.response.text

        raise RuntimeError(
            f"SerpApi HTTP {exc.response.status_code}: {error_message}"
        ) from exc

    except httpx.RequestError as exc:
        raise RuntimeError(
            f"Unable to connect to SerpApi: {str(exc)}"
        ) from exc

    if data.get("error"):
        raise RuntimeError(
            f"SerpApi error: {data['error']}"
        )

    shopping_results = data.get("shopping_results", [])

    products = []

    for item in shopping_results:
        products.append({
            "title": item.get("title"),
            "price": item.get("price"),
            "extracted_price": item.get("extracted_price"),
            "source": item.get("source"),
            "product_link": item.get("product_link"),
            "rating": item.get("rating"),
            "reviews": item.get("reviews"),
            "thumbnail": item.get("thumbnail"),
            "delivery": item.get("delivery"),
        })

       # Apply the buyer's price range locally.
    if min_price is not None or max_price is not None:
        filtered_products = []

        for product in products:
            price = product.get("extracted_price")

            if price is None:
                continue

            if min_price is not None and price < min_price:
                continue

            if max_price is not None and price > max_price:
                continue

            filtered_products.append(product)

        products = filtered_products

    # Return the final search results.
    return {
        "query": query,
        "country": country,
        "total_results": len(products),
        "products": products,
    }