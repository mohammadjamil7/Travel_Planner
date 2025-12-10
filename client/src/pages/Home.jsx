import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Search from "./Search";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Home() {
  const [destinations, setDestinations] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`${API_BASE}/api/destinations`);
        setDestinations(data.destinations || []);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Unable to load destinations. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const filtered = useMemo(() => {
    const term = searchKeyword.trim().toLowerCase();
    if (!term) return destinations;
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(term) ||
        (d.country || "").toLowerCase().includes(term)
    );
  }, [destinations, searchKeyword]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Discover destinations</h2>
          <p className="text-sm text-gray-400">
            Browse places from the Travel Planner API and filter by name or country.
          </p>
        </div>
      </div>

      <Search searchKeyword={searchKeyword} setSearchKeyword={setSearchKeyword} />

      {loading && (
        <p className="text-center text-sm text-gray-300 animate-pulse">
          Loading destinations...
        </p>
      )}

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((destination) => (
            <div
              key={destination.id}
              className="border border-white/10 rounded-lg bg-slate-900/60 p-4 shadow transition hover:bg-gray-800 hover:shadow-lg"
            >
              <h3 className="text-lg font-semibold text-white">{destination.name}</h3>
              <p className="text-sm text-gray-400">{destination.country}</p>
              <ul className="mt-3 space-y-1 text-sm text-gray-300">
                {(destination.highlights || []).slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-slate-800/70 px-2 py-1 text-xs uppercase tracking-wide text-gray-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {!filtered.length && (
            <p className="col-span-full text-center text-sm text-gray-400">
              No destinations match your search.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
