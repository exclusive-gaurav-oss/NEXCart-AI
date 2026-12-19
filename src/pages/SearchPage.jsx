
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  Star,
  Truck,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialQuery = searchParams.get("q") || "";
  const initialMin = Number(searchParams.get("min_price") || 0);
  const initialMax = Number(searchParams.get("max_price") || 7000);

  const [query, setQuery] = useState(initialQuery);
  const [minPrice, setMinPrice] = useState(initialMin);
  const [maxPrice, setMaxPrice] = useState(initialMax);
  const [sortBy, setSortBy] = useState("value");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  // Fetch live shopping results from our FastAPI backend.
  useEffect(() => {
    if (!initialQuery.trim()) {
      setProducts([]);
      setSearched(false);
      return;
    }

    let cancelled = false;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        setSearched(true);

        const response = await api.get("/search/", {
          params: {
            q: initialQuery,
            min_price: initialMin,
            max_price: initialMax,
            country: "in",
          },
        });

        if (!cancelled) {
          setProducts(response.data.products || []);
        }
      } catch (err) {
        if (!cancelled) {
          setProducts([]);
          setError(
            err.response?.data?.detail ||
            err.message ||
            "Unable to retrieve shopping results."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [initialQuery, initialMin, initialMax]);

  // Submit a new search.
  const handleSearch = (event) => {
    event.preventDefault();

    if (!query.trim()) return;

    if (minPrice > maxPrice) {
      setError("Minimum price cannot exceed maximum price.");
      return;
    }

    setSearchParams({
      q: query.trim(),
      min_price: String(minPrice),
      max_price: String(maxPrice),
    });
  };

  // Apply updated price filters.
  const applyFilters = () => {
    if (minPrice > maxPrice) {
      setError("Minimum price cannot exceed maximum price.");
      return;
    }

    if (query.trim()) {
      setSearchParams({
        q: query.trim(),
        min_price: String(minPrice),
        max_price: String(maxPrice),
      });
    }
  };

  // Sort the retrieved products.
  const sortedProducts = [...products].sort((a, b) => {
    const priceA = Number(a.extracted_price ?? Infinity);
    const priceB = Number(b.extracted_price ?? Infinity);

    if (sortBy === "price_low") return priceA - priceB;
    if (sortBy === "price_high") return priceB - priceA;

    if (sortBy === "rating") {
      return Number(b.rating || 0) - Number(a.rating || 0);
    }

    // Temporary value ranking based on rating and price.
    const valueA = Number(a.rating || 0) / Math.max(priceA, 1);
    const valueB = Number(b.rating || 0) / Math.max(priceB, 1);

    return valueB - valueA;
  });

  const formatPrice = (price) => {
    if (price === null || price === undefined || price === "") {
      return "Price unavailable";
    }

    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(price));
  };

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 sm:py-10">

        <button
          onClick={() => navigate("/")}
          className="mb-6 flex items-center gap-2 rounded-full px-1 py-2 text-sm font-bold text-[#747d92] transition hover:text-[#635bff]"
        >
          <ArrowLeft size={17} />
          Back to home
        </button>

        <form
          onSubmit={handleSearch}
          className="search-command mb-8 flex flex-col gap-2 rounded-[20px] p-2 sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-3 px-3">
            <Search className="text-[#635bff]" size={21} />

            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What are you looking for?"
              className="h-12 w-full bg-transparent text-[15px] outline-none placeholder:text-[#a1a6b5]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-[14px] bg-[#635bff] px-7 py-3 font-bold text-white shadow-[0_10px_22px_rgba(99,91,255,0.18)] transition hover:-translate-y-0.5 hover:bg-[#554de8] disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[270px_1fr]">

          {/* FILTER SIDEBAR */}
          <aside className="filter-panel h-fit rounded-[22px] p-5 sm:p-6">
            <div className="mb-6 flex items-center gap-2">
              <SlidersHorizontal size={19} className="text-[#635bff]" />
              <h2 className="text-lg font-black tracking-tight">Refine results</h2>
            </div>

            <h3 className="mb-4 font-semibold text-gray-800">
              Price range
            </h3>

            <div className="mb-4 flex items-center gap-3">
              <div className="flex-1">
                <label className="mb-1 block text-xs text-gray-500">
                  Minimum (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(event) =>
                    setMinPrice(Math.max(0, Number(event.target.value)))
                  }
                  className="field w-full rounded-xl px-3 py-2.5 text-sm"
                />
              </div>

              <div className="flex-1">
                <label className="mb-1 block text-xs text-gray-500">
                  Maximum (₹)
                </label>
                <input
                  type="number"
                  min={minPrice}
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(Math.max(minPrice, Number(event.target.value)))
                  }
                  className="field w-full rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="200000"
              step="1000"
              value={Math.min(maxPrice, 200000)}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="w-full accent-violet-600"
            />

            <div className="mt-2 flex justify-between text-xs text-gray-400">
              <span>₹0</span>
              <span>₹2,00,000</span>
            </div>

            <button
              onClick={applyFilters}
              className="mt-5 w-full rounded-xl bg-[#635bff] py-3 text-sm font-bold text-white shadow-[0_10px_22px_rgba(99,91,255,0.16)] transition hover:-translate-y-0.5 hover:bg-[#554de8]"
            >
              Apply filters
            </button>

            <div className="mt-6 border-t border-gray-100 pt-6">
              <h3 className="mb-3 font-semibold text-gray-800">
                Sort results
              </h3>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="field w-full rounded-xl px-3 py-3 text-sm"
              >
                <option value="value">Best value for money</option>
                <option value="price_low">Price: low to high</option>
                <option value="price_high">Price: high to low</option>
                <option value="rating">Highest rated</option>
              </select>
            </div>

            <button
              onClick={() => {
                setMinPrice(0);
                setMaxPrice(7000);
                setSortBy("value");
                if (query.trim()) {
                  setSearchParams({
                    q: query.trim(),
                    min_price: "0",
                    max_price: "7000",
                  });
                }
              }}
              className="mt-6 w-full rounded-xl border border-[#e5e7ef] bg-white py-3 text-sm font-bold text-[#747d92] transition hover:border-[#cbc8ff] hover:text-[#554de8]"
            >
              Reset filters
            </button>
          </aside>

          {/* RESULTS AREA */}
          <section className="result-panel min-w-0 rounded-[22px] p-4 sm:p-6">
            <div className="mb-5">
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#635bff]">
                Search results
              </div>
              <h2 className="text-2xl font-black tracking-[-0.035em] text-[#172033]">
                {initialQuery ? `Best matches for "${initialQuery}"` : "Discover a product"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Budget: {formatPrice(initialMin)} – {formatPrice(initialMax)}
                {" · "}
                {products.length} products found
              </p>
            </div>

            {loading && (
              <div className="flex min-h-80 flex-col items-center justify-center rounded-[20px] border border-[#eceef5] bg-[#fafaff]">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-[0_10px_30px_rgba(99,91,255,0.12)]">
                  <RefreshCw size={26} className="animate-spin text-[#635bff]" />
                </div>
                <p className="mt-4 font-medium text-gray-700">
                  Searching shopping websites...
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                  Comparing available product listings
                  <span className="loading-dots flex gap-1">
                    <span className="!h-1.5 !w-1.5" />
                    <span className="!h-1.5 !w-1.5" />
                    <span className="!h-1.5 !w-1.5" />
                  </span>
                </p>
              </div>
            )}

            {!loading && error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                <h3 className="font-semibold text-red-700">
                  Search failed
                </h3>
                <p className="mt-2 text-sm text-red-600">{error}</p>
              </div>
            )}

            {!loading && !error && searched && products.length === 0 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
                <Sparkles size={35} className="mx-auto text-violet-600" />
                <h3 className="mt-4 font-bold text-gray-800">
                  No products found
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try a different search or adjust your budget.
                </p>
              </div>
            )}

            {!loading && !error && sortedProducts.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {sortedProducts.map((product, index) => (
                  <article
                    key={`${product.product_link || product.title}-${index}`}
                    className="product-card overflow-hidden rounded-[20px] border border-[#e7e9f2] bg-white"
                  >
                    <div className="flex h-48 items-center justify-center bg-[linear-gradient(145deg,#f7f7ff,#fdf8f2)] p-4">
                      {product.thumbnail ? (
                        <img
                          src={product.thumbnail}
                          alt={product.title || "Product"}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <Search size={40} className="text-gray-300" />
                      )}
                    </div>

                    <div className="p-5">
                      <p className="text-xs font-bold text-[#635bff]">
                        {product.source || "Shopping result"}
                      </p>

                      <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold text-gray-900">
                        {product.title || "Unnamed product"}
                      </h3>

                      <p className="mt-3 text-2xl font-black tracking-tight text-[#4f46c8]">
                        {formatPrice(product.extracted_price)}
                      </p>

                      {product.rating && (
                        <div className="mt-2 flex items-center gap-1 text-sm text-gray-600">
                          <Star size={15} className="fill-amber-400 text-amber-400" />
                          {product.rating}
                          {product.reviews ? ` (${product.reviews} reviews)` : ""}
                        </div>
                      )}

                      {product.delivery && (
                        <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                          <Truck size={15} />
                          {product.delivery}
                        </p>
                      )}

                      {product.product_link && (
                        <a
                          href={product.product_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#635bff] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_18px_rgba(99,91,255,0.16)] transition hover:-translate-y-0.5 hover:bg-[#554de8]"
                        >
                          Visit store
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {!loading && !error && !searched && (
              <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 text-center">
                <Sparkles size={35} className="text-violet-600" />
                <h3 className="mt-4 text-lg font-bold text-gray-800">
                  Ready to discover better deals?
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Enter a product name to discover shopping listings.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default SearchPage;
