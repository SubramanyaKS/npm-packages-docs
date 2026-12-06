import { useEffect, useState } from "react";
import { NpmPackageStats, PackageInfo } from "../utils/types";

export function useNpmStats(packages: PackageInfo[]): {
  stats: Record<string, NpmPackageStats>;
  loading: boolean;
} {
  const [stats, setStats] = useState<Record<string, NpmPackageStats>>(() => {
    const initial: Record<string, NpmPackageStats> = {};
    for (const pkg of packages) {
      initial[pkg.npmName] = { version: pkg.fallbackVersion, downloads: null };
    }
    return initial;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      const results = await Promise.all(
        packages.map(async (pkg) => {
          const encoded = encodeURIComponent(pkg.npmName);
          let version = pkg.fallbackVersion;
          let downloads: number | null = null;

          try {
            const [regRes, dlRes] = await Promise.allSettled([
              fetch(`https://registry.npmjs.org/${encoded}/latest`),
              fetch(`https://api.npmjs.org/downloads/point/last-month/${encoded}`),
            ]);

            if (regRes.status === "fulfilled" && regRes.value.ok) {
              const regData = (await regRes.value.json()) as { version?: string };
              if (regData.version) version = regData.version;
            }

            if (dlRes.status === "fulfilled" && dlRes.value.ok) {
              const dlData = (await dlRes.value.json()) as { downloads?: number };
              if (typeof dlData.downloads === "number") downloads = dlData.downloads;
            }
          } catch {
            // Keep fallback values silently
          }

          return [pkg.npmName, { version, downloads }] as const;
        })
      );

      if (!cancelled) {
        setStats(Object.fromEntries(results));
        setLoading(false);
      }
    }

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [packages]);

  return { stats, loading };
}
