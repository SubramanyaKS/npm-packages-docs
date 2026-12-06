import { useEffect } from "react";
import { CopyButton } from "./CopyButton";
import { PackagePlayground } from "./Playgrounds";
import { PackageModalProps } from "../utils/types";


export function PackageModal({ pkg, stats, onClose }: PackageModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const version = stats?.version ?? pkg.fallbackVersion;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="pkg-badges">
              <span className={`cat-badge cat-${pkg.category.toLowerCase()}`}>
                {pkg.category}
              </span>
              <span className="version-pill">v{version}</span>
              {stats?.downloads !== null && stats?.downloads !== undefined && (
                <span className="version-pill">
                  {stats.downloads.toLocaleString()} downloads/mo
                </span>
              )}
            </div>
            <h2 className="modal-title">{pkg.displayName}</h2>
          </div>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label="Close documentation"
          >
            ✕
          </button>
        </div>

        <p className="modal-desc">{pkg.description}</p>

        <div className="modal-actions">
          <div className="install-bar modal-install">
            <code>{pkg.installCmd}</code>
            <CopyButton text={pkg.installCmd} />
          </div>
          <div className="ext-links">
            <a href={pkg.npmUrl} target="_blank" rel="noreferrer" className="btn-primary">
              npm ↗
            </a>
            <a href={pkg.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
              GitHub ↗
            </a>
          </div>
        </div>

        {pkg.hasPlayground && (
          <section className="modal-section">
            <h3>Interactive Playground</h3>
            <PackagePlayground packageId={pkg.id} />
          </section>
        )}

        <section className="modal-section">
          <h3>Key Highlights</h3>
          <ul className="highlights-list">
            {pkg.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="modal-section">
          <div className="section-head">
            <h3>Quick Start</h3>
            <CopyButton text={pkg.codeExample} label="Copy snippet" />
          </div>
          <pre className="code-block">
            <code>{pkg.codeExample}</code>
          </pre>
        </section>

        <section className="modal-section">
          <h3>{pkg.optionsTitle}</h3>
          <div className="table-wrap">
            <table className="options-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {pkg.options.map((opt) => (
                  <tr key={opt.name}>
                    <td>
                      <code>{opt.name}</code>
                    </td>
                    <td>
                      <code className="type-code">{opt.type}</code>
                    </td>
                    <td>
                      <code>{opt.defaultValue}</code>
                    </td>
                    <td>{opt.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
