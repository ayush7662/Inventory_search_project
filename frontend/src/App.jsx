import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import ProductRow from "./components/ProductRow";
import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://inventory-search-project-eta.vercel.app/search";

function App() {
  const [theme, setTheme] = useState("light");
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    minPrice: "",
    maxPrice: "",
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("inventory-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      return;
    }
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    window.localStorage.setItem("inventory-theme", theme);
  }, [theme]);

  const categories = useMemo(
    () => ["Appliances", "Electronics", "Furniture", "Safety", "Tools", "Warehouse"],
    [],
  );

  const onFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const buildQueryParams = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (String(value).trim() !== "") {
        params.set(key, value.trim());
      }
    });
    return params.toString();
  };

  const runSearch = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setHasSearched(true);

    try {
      const query = buildQueryParams();
      const url = query ? `${API_BASE_URL}/search?${query}` : `${API_BASE_URL}/search`;
      const response = await fetch(url);
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Unable to fetch inventory.");
      }

      setResults(payload);
    } catch (err) {
      setResults([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const onReset = () => {
    setFilters({ q: "", category: "", minPrice: "", maxPrice: "" });
    setResults([]);
    setError("");
    setHasSearched(false);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <main className={`page ${theme}`}>
      <section className="container">
        <header className="page-header">
          <div>
            <span className="eyebrow">Buyer Dashboard</span>
            <h1>Zeerostock Inventory Search</h1>
            <p>
              Search supplier inventory with smart filters for product, category, and price range.
            </p>
          </div>
          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
          </button>
        </header>

        <SearchBar
          filters={filters}
          categories={categories}
          onFilterChange={onFilterChange}
          onSearch={runSearch}
          onReset={onReset}
          loading={loading}
          isDark={theme === "dark"}
        />

        <section className="card result-card">
          <div className="result-header">
            <h2>Search Results</h2>
            <span>{results.length} item(s)</span>
          </div>

          {error && <p className="error">{error}</p>}

          {!error && hasSearched && !loading && results.length === 0 && (
            <p className="empty-state">
              Sorry, we could not find any products matching your criteria.
            </p>
          )}

          {!hasSearched && <p className="hint">Apply filters and click search to load inventory.</p>}

          {loading && <p className="hint">Loading inventory...</p>}

          {!loading && results.length > 0 && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Supplier</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((item) => (
                    <ProductRow key={item.id} item={item} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
