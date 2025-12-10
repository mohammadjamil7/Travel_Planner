import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Trips() {
  const [destinations, setDestinations] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    destinationId: "",
    startDate: "",
    endDate: "",
    notes: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [destRes, tripsRes] = await Promise.all([
          axios.get(`${API_BASE}/api/destinations`),
          axios.get(`${API_BASE}/api/trips`),
        ]);
        setDestinations(destRes.data.destinations || []);
        setTrips(tripsRes.data.trips || []);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Unable to load trips. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.destinationId || !form.startDate || !form.endDate) {
      return;
    }

    try {
      const { data } = await axios.post(`${API_BASE}/api/trips`, {
        title: form.title,
        destinationId: Number(form.destinationId),
        startDate: form.startDate,
        endDate: form.endDate,
        notes: form.notes,
      });
      const created = data.trip;
      setTrips((prev) => [...prev, created]);
      setForm({
        title: "",
        destinationId: "",
        startDate: "",
        endDate: "",
        notes: "",
      });
    } catch (err) {
      console.error(err);
      setError("Unable to create trip. Please try again.");
    }
  };

  const tripsWithDestination = useMemo(
    () =>
      trips.map((trip) => ({
        ...trip,
        destinationName:
          destinations.find((d) => d.id === trip.destinationId)?.name ??
          "Unknown destination",
      })),
    [trips, destinations]
  );

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl bg-slate-900/70 p-4 ring-1 ring-white/10"
      >
        <h2 className="text-lg font-semibold text-white">Create a new trip</h2>
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1 space-y-4">
            <div>
              <label className="mb-1 block text-sm text-gray-300">
                Trip title
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full rounded-lg border bg-slate-900/60 p-2 text-white placeholder:text-gray-500"
                placeholder="e.g. Summer in Vancouver"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-300">
                Destination
              </label>
              <select
                name="destinationId"
                value={form.destinationId}
                onChange={handleChange}
                className="w-full rounded-lg border bg-slate-900/60 p-2 text-white"
              >
                <option value="">Select a destination</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.country})
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="mb-1 block text-sm text-gray-300">
                  Start date
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  className="w-full rounded-lg border bg-slate-900/60 p-2 text-white"
                />
              </div>
              <div className="flex-1">
                <label className="mb-1 block text-sm text-gray-300">
                  End date
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={form.endDate}
                  onChange={handleChange}
                  className="w-full rounded-lg border bg-slate-900/60 p-2 text-white"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-300">Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border bg-slate-900/60 p-2 text-white placeholder:text-gray-500"
                placeholder="Optional notes, bookings, reminders..."
              />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-4">
          <button
            type="submit"
            className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
          >
            Save trip
          </button>
        </div>
      </form>

      {loading && (
        <p className="animate-pulse text-center text-sm text-gray-300">
          Loading trips...
        </p>
      )}

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2">
          {tripsWithDestination.map((trip) => (
            <div
              key={trip.id}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-inner transition hover:bg-gray-900/70"
            >
              <h3 className="text-lg font-semibold text-white">
                {trip.title}
              </h3>
              <p className="text-sm text-gray-300">
                {trip.startDate} – {trip.endDate}
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Destination: {trip.destinationName}
              </p>
              {trip.notes && (
                <p className="mt-2 text-sm text-gray-400">{trip.notes}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Trips;
