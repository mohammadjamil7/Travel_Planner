import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Trips from "./pages/Trips";
import Destination from "./pages/Destination";

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition ${
    isActive ? "bg-gray-700 text-white" : "text-gray-200 hover:bg-gray-700"
  }`;

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="bg-gray-800 text-white p-4 shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold">Travel Planner</span>
            <span className="text-xs uppercase tracking-wide text-gray-300">
              Plan • Discover • Track
            </span>
          </div>
          <nav className="flex items-center gap-2">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/trips" className={navLinkClass}>
              Trips
            </NavLink>
            <NavLink to="/destinations/paris" className={navLinkClass}>
              Destination
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">{children}</div>
          <div className="rounded-2xl bg-slate-900/70 p-4 ring-1 ring-white/10">
            <h3 className="mb-2 text-sm font-semibold text-gray-200">
              Quick Tips
            </h3>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>Use search on Home to find destinations.</li>
              <li>Manage itineraries under Trips.</li>
              <li>View details on Destination pages.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <div className="rounded-3xl bg-slate-900/70 shadow-2xl ring-1 ring-white/10">
              <div className="border-b border-white/10 bg-slate-900/60 px-6 py-5 backdrop-blur">
                <h1 className="text-2xl font-semibold">Home</h1>
                <p className="text-sm text-slate-300">
                  Search for destinations and start planning.
                </p>
              </div>
              <div className="p-6">
                <Home />
              </div>
            </div>
          </Layout>
        }
      />
      <Route
        path="/trips"
        element={
          <Layout>
            <div className="rounded-3xl bg-slate-900/70 shadow-2xl ring-1 ring-white/10">
              <div className="border-b border-white/10 bg-slate-900/60 px-6 py-5 backdrop-blur">
                <h1 className="text-2xl font-semibold">Trips</h1>
                <p className="text-sm text-slate-300">
                  View and manage your upcoming trips.
                </p>
              </div>
              <div className="p-6">
                <Trips />
              </div>
            </div>
          </Layout>
        }
      />
      <Route
        path="/destinations/:id"
        element={
          <Layout>
            <div className="rounded-3xl bg-slate-900/70 shadow-2xl ring-1 ring-white/10">
              <div className="border-b border-white/10 bg-slate-900/60 px-6 py-5 backdrop-blur">
                <h1 className="text-2xl font-semibold">Destination</h1>
                <p className="text-sm text-slate-300">
                  Explore destination details and highlights.
                </p>
              </div>
              <div className="p-6">
                <Destination />
              </div>
            </div>
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;

