
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { ShoppingBag, Search, Sparkles } from "lucide-react";

import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="app-shell min-h-screen">
      <nav className="site-nav">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <Link to="/" className="group flex items-center gap-3" aria-label="UniversalShop home">
            <span className="brand-mark">
              <ShoppingBag size={20} strokeWidth={2.2} />
            </span>
            <span className="text-[19px] font-bold tracking-[-0.04em] text-[#172033]">
              Universal<span className="text-[#635bff]">Shop</span>
            </span>
          </Link>

          <div className="nav-links">
            <Link
              to="/"
              className={location.pathname === "/" ? "nav-link active" : "nav-link"}
            >
              Discover
            </Link>
            <Link
              to="/search"
              className={location.pathname === "/search" ? "nav-link active" : "nav-link"}
            >
              <Search size={15} />
              Search
            </Link>
          </div>

          <div className="ai-status">
            <Sparkles size={14} />
            <span>AI shopping agent</span>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </div>
  );
}

export default App;
