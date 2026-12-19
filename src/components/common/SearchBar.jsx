
import { Search, Sparkles, ArrowRight } from "lucide-react";

function SearchBar({
  value,
  onChange,
  onSubmit,
  isSearching = false,
  placeholder = "Search for anything..."
}) {
  const handleSubmit = (event) => {
    event.preventDefault();

    if (value.trim() && !isSearching) {
      onSubmit();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl"
    >
      <div className="search-shell rounded-[22px] p-2 transition-all focus-within:border-[#7770ff]">
        <div className="flex items-center gap-2 px-2 sm:gap-3 sm:px-3">
          <Search
            size={22}
            className="shrink-0 text-[#635bff]"
          />

          <input
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            disabled={isSearching}
            className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-gray-800 outline-none placeholder:text-gray-400 sm:text-base"
          />

          <button
            type="submit"
            disabled={!value.trim() || isSearching}
            className="flex h-12 shrink-0 items-center gap-2 rounded-[14px] bg-[#635bff] px-4 text-sm font-bold text-white shadow-[0_10px_24px_rgba(99,91,255,0.24)] transition hover:-translate-y-0.5 hover:bg-[#554de8] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {isSearching ? (
              "Searching..."
            ) : (
              <>
                <span className="hidden sm:inline">Search</span>
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
        <Sparkles size={14} className="text-violet-500" />
        Describe what you need. Let AI find better options.
      </div>
    </form>
  );
}

export default SearchBar;
