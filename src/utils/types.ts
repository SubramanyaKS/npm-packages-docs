export type PackageCategory = "CLI" | "React" | "Utility";

interface OptionDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface PackageInfo {
  id: string;
  npmName: string;
  displayName: string;
  category: PackageCategory;
  featured?: boolean;
  tagline: string;
  description: string;
  fallbackVersion: string;
  installCmd: string;
  githubUrl: string;
  npmUrl: string;
  tags: string[];
  highlights: string[];
  codeExample: string;
  optionsTitle: string;
  options: OptionDoc[];
  hasPlayground?: boolean;
}

export interface CopyButtonProps {
  text: string;
  label?: string;
}

export interface PackageCardProps {
  pkg: PackageInfo;
  stats?: NpmPackageStats;
  onOpen: (pkg: PackageInfo) => void;
}

export interface NpmPackageStats {
  version: string;
  downloads: number | null;
}

export interface PackageModalProps {
  pkg: PackageInfo;
  stats?: NpmPackageStats;
  onClose: () => void;
}