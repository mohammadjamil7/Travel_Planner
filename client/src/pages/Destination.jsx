import { useParams } from "react-router-dom";

const mockDestinations = {
  paris: {
    name: "Paris",
    country: "France",
    highlights: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise"],
    summary:
      "Iconic landmarks, world-class art, and charming neighborhoods to explore.",
  },
  kyoto: {
    name: "Kyoto",
    country: "Japan",
    highlights: ["Fushimi Inari Shrine", "Arashiyama Bamboo Grove", "Kinkaku-ji"],
    summary:
      "Historic temples, serene gardens, and unforgettable cultural heritage.",
  },
};

function Destination() {
  const { id } = useParams();
  const destination = mockDestinations[id] ?? {
    name: "Unknown destination",
    country: "",
    highlights: [],
    summary: "No details available yet. Try selecting a known destination.",
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">{destination.name}</h2>
          <p className="text-sm text-gray-400">{destination.country}</p>
        </div>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-wide text-gray-200">
          Details
        </span>
      </div>
      <p className="text-sm text-gray-300">{destination.summary}</p>
      <div>
        <h3 className="text-sm font-semibold text-gray-200">Highlights</h3>
        <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {destination.highlights.length ? (
            destination.highlights.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-slate-900/60 px-3 py-2 text-sm text-gray-300 ring-1 ring-white/5"
              >
                {item}
              </li>
            ))
          ) : (
            <li className="text-sm text-gray-500">
              Add highlights once data is available.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Destination;

