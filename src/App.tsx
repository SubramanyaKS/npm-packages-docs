import { useEffect, useMemo, useState } from "react";
import { useLocalState } from "react-use-localstate";
import { ToggleSwitch } from "reactjs-toggleswitch";
import { PACKAGES, type PackageCategory, type PackageInfo } from "./data/packages";
import { useNpmStats } from "./hooks/useNpmStats";
import { PackageCard } from "./components/PackageCard";
import { PackageModal } from "./components/PackageModal";

type FilterCategory = "All" | PackageCategory;
const CATEGORIES: FilterCategory[] = ["All", "CLI", "React", "Utility"];

export default function App() {
  const [darkMode, setDarkMode] = useLocalState<boolean>("npm-docs-dark-mode", true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("All");
  const [selectedPkg, setSelectedPkg] = useState<PackageInfo | null>(() => {
    const hashId = window.location.hash.replace(/^#/, "");
    return PACKAGES.find((p) => p.id === hashId) ?? null;
  });

  const { stats, loading } = useNpmStats(PACKAGES);

  const openPackage = (pkg: PackageInfo) => {
    setSelectedPkg(pkg);
    window.history.replaceState(null, "", `#${pkg.id}`);
  };

  const closePackage = () => {
    setSelectedPkg(null);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  useEffect(() => {
    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      setSelectedPkg(PACKAGES.find((p) => p.id === hashId) ?? null);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PACKAGES.filter((pkg) => {
      if (category !== "All" && pkg.category !== category) return false;
      if (!q) return true;
      return (
        pkg.displayName.toLowerCase().includes(q) ||
        pkg.tagline.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q) ||
        pkg.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  const totalDownloads = useMemo(() => {
    return Object.values(stats).reduce((sum, s) => sum + (s.downloads ?? 0), 0);
  }, [stats]);

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <span className="brand-dot" />
            <span>Subramanya KS</span>
            <span className="brand-sub">/ npm packages</span>
          </div>

          <div className="topbar-right">
            <a
              href="https://www.npmjs.com/~subramanyaks"
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              npm Profile ↗
            </a>
            <a
              href="https://github.com/SubramanyaKS"
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              GitHub ↗
            </a>
            <div className="theme-toggle" title="Persisted with react-use-localstate & rendered with reactjs-toggleswitch">
              <span className="theme-label">{darkMode ? "🌙" : "☀️"}</span>
              <ToggleSwitch
                checked={darkMode}
                onToggle={setDarkMode}
                onColor="#6366f1"
                offColor="#cbd5e1"
                width="48px"
                ariaLabel="Toggle dark mode"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <span className="hero-pill">Open Source • TypeScript First</span>
          <h1>npm Packages & Developer Docs</h1>
          <p className="hero-sub">
            Lightweight CLI tools, React hooks, UI components, and zero-dependency utilities built
            for everyday developer workflows. Click any package to explore docs and live demos.
          </p>

          <div className="stats-row">
            <div className="stat-box">
              <span className="stat-num">{PACKAGES.length}</span>
              <span className="stat-label">Published Packages</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">
                {loading ? "…" : totalDownloads.toLocaleString()}
              </span>
              <span className="stat-label">Monthly npm Downloads</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">100%</span>
              <span className="stat-label">TypeScript & MIT</span>
            </div>
          </div>
        </section>

        <section className="controls">
          <input
            type="search"
            className="search-input"
            placeholder="Search packages, tags, or keywords (e.g. env, react, retry, cli)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search packages"
          />
          <div className="filter-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? "active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="pkg-grid" aria-label="Packages list">
          {filtered.length > 0 ? (
            filtered.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                stats={stats[pkg.npmName]}
                onOpen={openPackage}
              />
            ))
          ) : (
            <div className="empty-state">
              No packages match <strong>&ldquo;{query}&rdquo;</strong>.
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            Built by{" "}
            <a href="https://github.com/SubramanyaKS" target="_blank" rel="noreferrer">
              Subramanya KS
            </a>{" "}
            — powered by <code>react-use-localstate</code> &amp; <code>reactjs-toggleswitch</code>
          </span>
          <span>Live stats via npm registry API</span>
        </div>
      </footer>

      {selectedPkg && (
        <PackageModal
          pkg={selectedPkg}
          stats={stats[selectedPkg.npmName]}
          onClose={closePackage}
        />
      )}
    </div>
  );
}
