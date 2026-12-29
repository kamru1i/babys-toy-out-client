import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import AllToysCard from "./AllToysCard";
import useTitle from "../../hooks/useTitle";
import { API_BASE_URL } from "../../config/api";

const AllToys = () => {
  const [allToys, setAllToys] = useState([]);
  const [searchItem, setSearchItem] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useTitle("All Toys");

  const fetchAllToys = () => {
    setLoading(true);
    setError("");
    fetch(`${API_BASE_URL}/allToys?limit=20`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load toys");
        }
        return res.json();
      })
      .then((data) => {
        setAllToys(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setAllToys([]);
        setError("Could not load toys right now. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/allToys?limit=20`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load toys");
        }
        return res.json();
      })
      .then((data) => {
        setAllToys(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setAllToys([]);
          setError("Could not load toys right now. Please try again later.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchItem.trim();

    if (!query) {
      fetchAllToys();
      return;
    }

    setLoading(true);
    setError("");
    fetch(`${API_BASE_URL}/getToyBySearch?name=${encodeURIComponent(query)}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Search failed");
        }
        return res.json();
      })
      .then((data) => {
        setAllToys(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setAllToys([]);
        setError("Search failed. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="my-16 px-7 lg:px-16">
      <h2 className="text-3xl lg:text-5xl font-bold text-center">
        All <span className="text-[#F79837]">Toys</span>
      </h2>
      <form
        onSubmit={handleSearch}
        className="flex flex-col sm:flex-row items-stretch sm:items-center w-full md:w-1/2 mx-auto gap-4 mt-12"
      >
        <input
          value={searchItem}
          onChange={(e) => setSearchItem(e.target.value)}
          type="text"
          placeholder="Search toy by name..."
          className="input input-warning w-full"
        />
        <button
          type="submit"
          className="px-6 py-3 text-lg font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded-lg hover:bg-transparent hover:text-[#F79837] transition-colors"
        >
          Search
        </button>
      </form>

      <div className="mt-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <ClipLoader color="#F79837" size={60} />
          </div>
        ) : error ? (
          <p className="text-center text-red-600 text-lg py-12">{error}</p>
        ) : allToys.length === 0 ? (
          <p className="text-center text-gray-500 text-lg py-12">
            No toys found.
          </p>
        ) : (
          <div className="overflow-x-auto w-full">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Seller Name</th>
                  <th>Toy Name</th>
                  <th>Sub-category</th>
                  <th>Price</th>
                  <th>Available Quantity</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {allToys.map((toy) => (
                  <AllToysCard key={toy._id} toy={toy} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllToys;
