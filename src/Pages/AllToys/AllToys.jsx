import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaList, FaThLarge } from "react-icons/fa";
import AllToysCard from "./AllToysCard";
import CategoryCard from "../Home/Category/CategoryCard";
import useTitle from "../../hooks/useTitle";
import { API_BASE_URL } from "../../config/api";
import { CardSkeletonGrid, TableSkeletonRows } from "../../components/Skeletons";

const CATEGORIES = [
  "All",
  "Lego City",
  "Lego Star War",
  "Lego Architecture",
  "Lego Car",
];

const LIMIT = 8;

const AllToys = () => {
  useTitle("All Toys");

  const [toys, setToys] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");

  // Debounce search input (350ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      meta: "true",
      page: String(page),
      limit: String(LIMIT),
    });

    if (debouncedSearch) params.set("search", debouncedSearch);
    if (category && category !== "All") params.set("category", category);
    if (minPrice !== "") params.set("minPrice", minPrice);
    if (maxPrice !== "") params.set("maxPrice", maxPrice);
    if (sort) params.set("sort", sort);

    fetch(`${API_BASE_URL}/allToys?${params.toString()}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load toys");
        }
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data.toys)) {
          setToys(data.toys);
          setTotal(Number(data.total || 0));
          setTotalPages(Math.max(1, Number(data.totalPages || 1)));
        } else if (Array.isArray(data)) {
          setToys(data);
          setTotal(data.length);
          setTotalPages(1);
        } else {
          setToys([]);
          setTotal(0);
          setTotalPages(1);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setToys([]);
          setTotal(0);
          setError("Could not load toys right now. Please try again later.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, debouncedSearch, category, minPrice, maxPrice, sort]);

  const markLoading = () => {
    setLoading(true);
    setError("");
  };

  const handleCategoryChange = (cat) => {
    if (cat === category) return;
    markLoading();
    setCategory(cat);
    setPage(1);
  };

  const handleSortChange = (e) => {
    markLoading();
    setSort(e.target.value);
    setPage(1);
  };

  const handleMinPriceChange = (e) => {
    markLoading();
    setMinPrice(e.target.value);
    setPage(1);
  };

  const handleMaxPriceChange = (e) => {
    markLoading();
    setMaxPrice(e.target.value);
    setPage(1);
  };

  const handleSearchChange = (e) => {
    markLoading();
    setSearchInput(e.target.value);
  };

  const handleResetFilters = () => {
    markLoading();
    setSearchInput("");
    setDebouncedSearch("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("");
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;
    markLoading();
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startItem = total === 0 ? 0 : (page - 1) * LIMIT + 1;
  const endItem = Math.min(page * LIMIT, total);

  return (
    <div className="my-12 lg:my-16 px-5 lg:px-16">
      <div className="text-center space-y-3 mb-10">
        <h2 className="text-3xl lg:text-5xl font-bold">
          All <span className="text-[#F79837]">Toys</span>
        </h2>
        <p className="text-base lg:text-lg opacity-80">
          Filter by theme, price range, rating, or search instantly across our
          curated LEGO catalog.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`btn btn-sm rounded-full px-4 ${
              category === cat
                ? "bg-[#F79837] text-white border-[#F79837]"
                : "btn-outline border-base-300 hover:border-[#F79837] hover:text-[#F79837]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filter Toolbar */}
      <div className="bg-base-200 border border-base-300 rounded-xl p-4 lg:p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
        <label className="flex flex-col gap-1 text-sm font-medium lg:col-span-2">
          Search
          <input
            value={searchInput}
            onChange={handleSearchChange}
            type="search"
            placeholder="Search by toy, theme, or seller..."
            className="input input-bordered input-sm lg:input-md w-full bg-base-100"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium">
          Min Price ($)
          <input
            value={minPrice}
            onChange={handleMinPriceChange}
            type="number"
            min="0"
            placeholder="0"
            className="input input-bordered input-sm lg:input-md w-full bg-base-100"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium">
          Max Price ($)
          <input
            value={maxPrice}
            onChange={handleMaxPriceChange}
            type="number"
            min="0"
            placeholder="600"
            className="input input-bordered input-sm lg:input-md w-full bg-base-100"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium">
          Sort By
          <select
            value={sort}
            onChange={handleSortChange}
            className="select select-bordered select-sm lg:select-md w-full bg-base-100"
          >
            <option value="">Default</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating_desc">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </label>

        <button
          type="button"
          onClick={handleResetFilters}
          className="btn btn-outline btn-sm lg:btn-md border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837]"
        >
          Reset Filters
        </button>
      </div>

      {/* Results Meta & View Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-8 mb-4">
        <p className="text-sm lg:text-base font-medium opacity-80">
          {loading
            ? "Loading toys..."
            : `Showing ${startItem}–${endItem} of ${total} toys`}
        </p>

        <div className="join border border-base-300 rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-label="Grid view"
            className={`btn btn-sm join-item ${
              viewMode === "grid"
                ? "bg-[#F79837] text-white border-[#F79837]"
                : "btn-ghost"
            }`}
          >
            <FaThLarge aria-hidden="true" />
            Grid
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            aria-label="Table view"
            className={`btn btn-sm join-item ${
              viewMode === "table"
                ? "bg-[#F79837] text-white border-[#F79837]"
                : "btn-ghost"
            }`}
          >
            <FaList aria-hidden="true" />
            Table
          </button>
        </div>
      </div>

      {/* Catalog Content */}
      {loading ? (
        viewMode === "grid" ? (
          <CardSkeletonGrid count={8} />
        ) : (
          <TableSkeletonRows rows={6} cols={6} />
        )
      ) : error ? (
        <p className="text-center text-error text-lg py-12">{error}</p>
      ) : toys.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <p className="opacity-70 text-xl">
            No toys matched your current filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="btn bg-[#F79837] text-white border-[#F79837]"
          >
            Show All Toys
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {toys.map((toy) => (
            <CategoryCard key={toy._id} toy={toy} />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto w-full border border-base-300 rounded-xl bg-base-100">
          <table className="table w-full">
            <thead className="bg-base-200">
              <tr>
                <th>Toy</th>
                <th>Seller</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {toys.map((toy) => (
                <AllToysCard key={toy._id} toy={toy} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => handlePageChange(page - 1)}
            className="btn btn-sm btn-outline border-base-300"
            aria-label="Previous page"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          {Array.from({ length: totalPages }).map((_, idx) => {
            const p = idx + 1;
            return (
              <button
                key={p}
                type="button"
                onClick={() => handlePageChange(p)}
                className={`btn btn-sm ${
                  p === page
                    ? "bg-[#F79837] text-white border-[#F79837]"
                    : "btn-outline border-base-300"
                }`}
              >
                {p}
              </button>
            );
          })}
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => handlePageChange(page + 1)}
            className="btn btn-sm btn-outline border-base-300"
            aria-label="Next page"
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};

export default AllToys;
