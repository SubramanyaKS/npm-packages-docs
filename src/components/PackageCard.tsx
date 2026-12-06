import { PackageCardProps } from "../utils/types";
import { CopyButton } from "./CopyButton";



export function PackageCard({ pkg, stats, onOpen }: PackageCardProps) {
  const version = stats?.version ?? pkg.fallbackVersion;
  const downloads = stats?.downloads;

  return (
    <article
      className={`pkg-card ${pkg.featured ? "featured" : ""}`}
      onClick={() => onOpen(pkg)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(pkg);
        }
      }}
    >
      <div className="pkg-card-top">
        <div className="pkg-badges">
          <span className={`cat-badge cat-${pkg.category.toLowerCase()}`}>
            {pkg.category}
          </span>
          {pkg.featured && <span className="featured-badge">★ Flagship</span>}
          {pkg.hasPlayground && <span className="demo-badge">Interactive Demo</span>}
        </div>
        <span className="version-pill">v{version}</span>
      </div>

      <h3 className="pkg-title">{pkg.displayName}</h3>
      <p className="pkg-tagline">{pkg.tagline}</p>

      <div className="pkg-tags">
        {pkg.tags.map((tag) => (
          <span key={tag} className="tag-chip">
            {tag}
          </span>
        ))}
      </div>

      <div className="install-bar" onClick={(e) => e.stopPropagation()}>
        <code>{pkg.installCmd}</code>
        <CopyButton text={pkg.installCmd} />
      </div>

      <div className="pkg-card-footer">
        <span className="dl-stat">
          {downloads !== null && downloads !== undefined
            ? `${downloads.toLocaleString()} / mo`
            : "npm registry"}
        </span>
        <span className="open-docs-link">View Docs →</span>
      </div>
    </article>
  );
}
