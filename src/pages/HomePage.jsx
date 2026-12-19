
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  RefreshCw,
  ShieldCheck,
  Globe2,
  TrendingDown,
  ArrowUpRight,
  Zap,
  BadgeCheck,
} from "lucide-react";

import SearchBar from "../components/common/SearchBar";
import useProducts from "../hooks/useProducts";
import ProductGrid from "../components/products/ProductGrid";

function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const { products, loading, error, refetch } = useProducts();

  const handleSearch = () => {
    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <main className="min-h-screen">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-8 sm:pt-20">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="hero-glow -right-24 top-10 h-72 w-72 bg-[#ebeaff]" />
        <div className="hero-glow -left-28 bottom-16 h-64 w-64 bg-[#fff0df]" />

        <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.18fr_0.82fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dedcff] bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#635bff] shadow-[0_8px_24px_rgba(99,91,255,0.07)]">
              <Sparkles size={15} />
              AI-powered discovery
            </div>

            <h1 className="max-w-[760px] text-[46px] font-black leading-[1.02] tracking-[-0.055em] text-[#172033] sm:text-[58px] lg:text-[68px]">
              Find it. Compare it.
              <span className="mt-2 block text-[#635bff]">
                Choose it confidently.
              </span>
            </h1>

            <p className="mt-6 max-w-[640px] text-base leading-7 text-[#697188] sm:text-lg">
              Describe what you need and your budget. UniversalShop brings the
              most useful choices into one beautifully simple view.
            </p>

            <div className="mt-8 w-full max-w-[680px]">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSubmit={handleSearch}
                placeholder="Try: Best laptop under ₹70,000 for coding..."
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Laptop for coding",
              "Wireless headphones",
              "Smartphone under ₹25k",
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => {
                  setSearchQuery(suggestion);
                  navigate(`/search?q=${encodeURIComponent(suggestion)}`);
                }}
                className="rounded-full border border-[#e1e4ef] bg-white/85 px-4 py-2 text-sm font-medium text-[#667085] transition hover:-translate-y-0.5 hover:border-[#bbb7ff] hover:text-[#554de8]"
              >
                {suggestion}
              </button>
            ))}
            </div>
          </div>

          <div className="relative hidden min-h-[390px] lg:block" aria-hidden="true">
            <div className="float-card absolute right-8 top-16 w-[280px] rounded-[26px] border border-white bg-white p-5">
              <div className="flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eff0ff] text-[#635bff]">
                  <Zap size={22} fill="currentColor" />
                </div>
                <span className="rounded-full bg-[#edf9f4] px-3 py-1 text-xs font-bold text-[#17875e]">
                  Best match
                </span>
              </div>
              <div className="mt-7 h-2 w-20 rounded-full bg-[#eceef5]" />
              <div className="mt-3 h-5 w-full rounded-lg bg-[#f1f2f7]" />
              <div className="mt-2 h-5 w-3/4 rounded-lg bg-[#f1f2f7]" />
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <div className="text-xs text-[#969dad]">From</div>
                  <div className="mt-1 text-2xl font-black text-[#172033]">₹58,490</div>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-full bg-[#635bff] text-white">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>

            <div className="float-card float-card-delay absolute bottom-12 left-0 w-[220px] rounded-[22px] border border-[#ebe6dc] bg-[#fffaf3] p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#e58a40] shadow-sm">
                  <TrendingDown size={19} />
                </span>
                <div>
                  <div className="text-xs font-medium text-[#9a7b61]">Price insight</div>
                  <div className="mt-1 font-black text-[#533b29]">12% below average</div>
                </div>
              </div>
            </div>

            <div className="float-card absolute bottom-2 right-0 flex items-center gap-2 rounded-full border border-white bg-white px-4 py-3 text-sm font-bold text-[#475069] shadow-lg">
              <BadgeCheck size={18} className="text-[#635bff]" />
              8 offers compared
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8">

        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#635bff]">
              <span className="h-px w-6 bg-[#635bff]" />
              Curated for you
            </div>
            <h2 className="text-3xl font-black tracking-[-0.04em] text-[#172033]">
              Discover products
            </h2>

            <p className="mt-2 text-sm text-[#7a8296]">
              Popular picks currently available in the database
            </p>
          </div>

          <button
            onClick={refetch}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-[#e2e5ef] bg-white px-4 py-2.5 text-sm font-bold text-[#5f6678] shadow-sm transition hover:-translate-y-0.5 hover:border-[#bbb7ff] hover:text-[#554de8] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {loading && (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-[24px] border border-[#eceef5] bg-white/80">
            <div className="loading-dots flex gap-2">
              <span />
              <span />
              <span />
            </div>
            <p className="mt-5 text-sm font-bold text-[#697188]">Curating products...</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-medium text-red-600">
              Unable to load products
            </p>

            <p className="mt-2 text-sm text-red-500">
              {error}
            </p>

            <button
              onClick={refetch}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="mb-5 text-sm text-gray-500">
              {products.length} products found
            </p>

            <ProductGrid products={products} />
          </>
        )}

      </section>
    </main>
  );
}

export default HomePage;
