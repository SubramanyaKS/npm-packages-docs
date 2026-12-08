import type { PackageCategory, PackageInfo } from "../utils/types";
export type { PackageCategory, PackageInfo };

export const PACKAGES: PackageInfo[] = [
  {
    id: "env-drift",
    npmName: "@subramanyaks/env-drift",
    displayName: "@subramanyaks/env-drift",
    category: "CLI",
    featured: true,
    tagline: "Zero-config CLI & library to detect env drift and public secret leaks.",
    description:
      "Statically scans JS, TS, React, Next.js, Vite, and Node.js repositories for process.env and import.meta.env references. Flags missing keys, dead variables, duplicate entries, and accidentally exposed client secrets (NEXT_PUBLIC_*, VITE_*) before they hit production.",
    fallbackVersion: "1.0.0",
    installCmd: "npx @subramanyaks/env-drift",
    githubUrl: "https://github.com/SubramanyaKS/env-drift",
    npmUrl: "https://www.npmjs.com/package/@subramanyaks/env-drift",
    tags: ["CLI", "Security", "CI/CD", "TypeScript"],
    highlights: [
      "Detects missing keys in .env and .env.example with exact file:line locations",
      "Flags dangerous public prefixes like NEXT_PUBLIC_DB_PASSWORD or VITE_JWT_SECRET",
      "--sync safely appends empty KEY= placeholders to .env.example without copying secrets",
      "--types auto-generates env.d.ts for NodeJS.ProcessEnv and ImportMetaEnv",
      "--ci exits with code 1 in GitHub Actions on blocking drift or secret leaks",
    ],
    codeExample: `# Audit current repo
npx @subramanyaks/env-drift

# Safely sync missing keys to .env.example (empty placeholders only)
npx @subramanyaks/env-drift --sync

# Generate env.d.ts for TypeScript autocomplete
npx @subramanyaks/env-drift --types

# Fail CI on missing vars or public secret leaks
npx @subramanyaks/env-drift --ci`,
    optionsTitle: "CLI Flags",
    options: [
      { name: "-d, --dir <path>", type: "string", defaultValue: '"."', description: "Project directory to scan" },
      { name: "--env <file>", type: "string", defaultValue: '".env"', description: "Local env file (also reads .env.local)" },
      { name: "--example <file>", type: "string", defaultValue: '".env.example"', description: "Example env file name" },
      { name: "--sync", type: "boolean", defaultValue: "false", description: "Append missing keys to .env.example as KEY=" },
      { name: "--types", type: "boolean", defaultValue: "false", description: "Generate env.d.ts declarations" },
      { name: "--ci", type: "boolean", defaultValue: "false", description: "Exit 1 on missing vars or secret leaks" },
      { name: "--json", type: "boolean", defaultValue: "false", description: "Output structured JSON report" },
    ],
    hasPlayground: true,
  },
  {
    id: "dead-assets",
    npmName: "@subramanyaks/dead-assets",
    displayName: "@subramanyaks/dead-assets",
    category: "CLI",
    featured: true,
    tagline: "Zero-dep CLI & library to find unused images, SVGs, fonts & duplicate assets.",
    description:
      "Scans frontend repos for unreferenced static assets, reports wasted KB/MB sorted largest-first, protects dynamic template paths (like /icons/${name}.svg) from accidental deletion, and optionally finds SHA-256 duplicate files.",
    fallbackVersion: "1.0.0",
    installCmd: "npx @subramanyaks/dead-assets",
    githubUrl: "https://github.com/SubramanyaKS/dead-assets",
    npmUrl: "https://www.npmjs.com/package/@subramanyaks/dead-assets",
    tags: ["CLI", "Frontend", "CI/CD", "Zero-Dep"],
    highlights: [
      "Zero runtime dependencies — instant npx runs with clean supply-chain security",
      "Lists unused images, SVGs, fonts & media sorted largest-first with wasted KB/MB",
      "Dynamic-path protection spares template references like /icons/${name}.svg",
      "Optional SHA-256 --duplicates detection, safe --delete --dry-run & --format github",
    ],
    codeExample: `# Audit current project
npx @subramanyaks/dead-assets

# Preview cleanup without deleting anything
npx @subramanyaks/dead-assets --delete --dry-run

# Also detect byte-identical duplicate images
npx @subramanyaks/dead-assets --duplicates

# Fail CI if unused assets exceed 100 KB
npx @subramanyaks/dead-assets --ci --max-kb 100 --format github`,
    optionsTitle: "CLI Flags",
    options: [
      { name: "-d, --dir <path>", type: "string", defaultValue: '"."', description: "Project directory to scan" },
      { name: "--assets <dirs>", type: "string", defaultValue: "entire repo", description: "Comma-separated asset folders" },
      { name: "--duplicates", type: "boolean", defaultValue: "false", description: "Find identical duplicate assets via SHA-256" },
      { name: "--delete / --dry-run", type: "boolean", defaultValue: "false", description: "Remove or preview cleanup of unused assets" },
      { name: "--ci / --max-kb <n>", type: "boolean / number", defaultValue: "false / 0", description: "Fail CI if unused assets exceed budget" },
      { name: "--format <type>", type: '"text" | "json" | "github"', defaultValue: '"text"', description: "Report output format" },
    ],
    hasPlayground: true,
  },
  {
    id: "react-use-localstate",
    npmName: "react-use-localstate",
    displayName: "react-use-localstate",
    category: "React",
    tagline: "Type-safe React hook to sync state with localStorage across tabs.",
    description:
      "A lightweight, zero-dependency drop-in replacement for React's useState that persists state to localStorage, stays synchronized across components and browser tabs, handles SSR and storage quota errors gracefully, and includes a clearState helper.",
    fallbackVersion: "1.2.0",
    installCmd: "npm install react-use-localstate",
    githubUrl: "https://github.com/SubramanyaKS/react-use-localstate",
    npmUrl: "https://www.npmjs.com/package/react-use-localstate",
    tags: ["React 18/19", "Hooks", "TypeScript", "Zero-Dep"],
    highlights: [
      "Drop-in useState API returning [value, setValue, clearValue]",
      "Automatic same-tab and cross-tab synchronization",
      "SSR-safe for Next.js and Remix with QuotaExceededError handling",
      "Supports functional updates and lazy initializers",
    ],
    codeExample: `import { useLocalState } from "react-use-localstate";

export function Counter() {
  const [count, setCount, clearCount] = useLocalState("count", 0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
      <button onClick={clearCount}>Clear</button>
    </div>
  );
}`,
    optionsTitle: "API Signature",
    options: [
      { name: "key", type: "string", defaultValue: "required", description: "The localStorage key to persist under" },
      { name: "initialValue", type: "T | (() => T)", defaultValue: "required", description: "Initial value or lazy initializer function" },
      { name: "returns[0]", type: "T", defaultValue: "—", description: "Current persisted state value" },
      { name: "returns[1]", type: "Dispatch<SetStateAction<T>>", defaultValue: "—", description: "Memoized state updater" },
      { name: "returns[2]", type: "() => void", defaultValue: "—", description: "Removes key from localStorage and resets state" },
    ],
    hasPlayground: true,
  },
  {
    id: "reactjs-toggleswitch",
    npmName: "reactjs-toggleswitch",
    displayName: "reactjs-toggleswitch",
    category: "React",
    tagline: "Accessible, customizable toggle switch component for React & TypeScript.",
    description:
      "A clean, lightweight React toggle switch supporting custom track/thumb colors, thumb icons via children, disabled states, ARIA switch semantics, and zero-config styling.",
    fallbackVersion: "1.4.0",
    installCmd: "npm install reactjs-toggleswitch",
    githubUrl: "https://github.com/SubramanyaKS/reactjs-toggleswitch",
    npmUrl: "https://www.npmjs.com/package/reactjs-toggleswitch",
    tags: ["React", "UI Component", "Accessible", "TypeScript"],
    highlights: [
      "Customizable onColor, offColor, thumbOnColor, thumbOffColor, and width",
      "Supports rendering custom icons inside the thumb via children",
      "Accessible checkbox-backed switch with ariaLabel, id, name, and value",
      "Full TypeScript definitions included",
    ],
    codeExample: `import { useState } from "react";
import { ToggleSwitch } from "reactjs-toggleswitch";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  return (
    <ToggleSwitch
      checked={dark}
      onToggle={setDark}
      onColor="#6366f1"
      offColor="#64748b"
      ariaLabel="Toggle dark mode"
    />
  );
}`,
    optionsTitle: "Component Props",
    options: [
      { name: "checked", type: "boolean", defaultValue: "required", description: "Whether the switch is on" },
      { name: "onToggle", type: "(checked: boolean) => void", defaultValue: "required", description: "Called with the new boolean state" },
      { name: "onColor / offColor", type: "string", defaultValue: '"#2196f3" / "#ccc"', description: "Track color when checked / unchecked" },
      { name: "thumbOnColor / thumbOffColor", type: "string", defaultValue: '"#ffffff"', description: "Thumb color when checked / unchecked" },
      { name: "disabled / disable", type: "boolean", defaultValue: "false", description: "Disables interaction (supports standard disabled & legacy disable)" },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Built-in size preset" },
      { name: "width", type: "string", defaultValue: "preset width", description: "Custom track width" },
      { name: "children", type: "ReactNode", defaultValue: "—", description: "Icon or content inside the thumb" },
    ],
    hasPlayground: true,
  },
  {
    id: "reactjs-texttospeech",
    npmName: "reactjs-texttospeech",
    displayName: "reactjs-texttospeech",
    category: "React",
    tagline: "Zero-dep Web Speech API hook with async voices, word highlighting & chunking.",
    description:
      "SSR-safe React hook for browser text-to-speech that handles Chrome's async voiceschanged loading, exposes real-time word boundaries (activeWord) for read-aloud highlighting, and auto-chunks long text to prevent Chrome's ~15-second cutoff bug.",
    fallbackVersion: "1.0.0",
    installCmd: "npm install reactjs-texttospeech",
    githubUrl: "https://github.com/SubramanyaKS/reactjs-texttospeech",
    npmUrl: "https://www.npmjs.com/package/reactjs-texttospeech",
    tags: ["React 18/19", "Hooks", "Web Speech API", "Zero-Dep"],
    highlights: [
      "Async browser voice loading (voices, voice, lang) handling Chrome voiceschanged",
      "Real-time word highlighting via activeWord ({ word, start, end }) and onBoundary",
      "Sentence-aware long-text auto-chunking fixes Chrome's 15-second speech cutoff",
      "SSR-safe with backward-compatible useSpeeched export",
    ],
    codeExample: `import { useTextToSpeech } from "reactjs-texttospeech";

export function Speaker() {
  const text = "Hello! Watch words highlight in real time.";
  const { speak, pause, resume, stop, isSpeaking, isPaused, activeWord } =
    useTextToSpeech({ rate: 1, pitch: 1, volume: 1 });

  return (
    <div>
      {activeWord && <p>Speaking: <mark>{activeWord.word}</mark></p>}
      <button onClick={() => speak(text)}>Play</button>
      <button onClick={isPaused ? resume : pause} disabled={!isSpeaking}>
        {isPaused ? "Resume" : "Pause"}
      </button>
      <button onClick={stop} disabled={!isSpeaking}>Stop</button>
    </div>
  );
}`,
    optionsTitle: "Hook Options & Returns",
    options: [
      { name: "rate / pitch / volume", type: "number", defaultValue: "1", description: "Speech speed, pitch, and volume controls" },
      { name: "voice / lang", type: "SpeechSynthesisVoice | string", defaultValue: "browser default", description: "Choose a specific voice or BCP-47 language" },
      { name: "chunkLength", type: "number", defaultValue: "200", description: "Max chars per chunk to prevent Chrome's 15s cutoff" },
      { name: "speak / pause / resume / stop", type: "functions", defaultValue: "—", description: "Playback controls" },
      { name: "activeWord", type: "ActiveWord | null", defaultValue: "null", description: "Currently spoken { word, start, end } for highlighting" },
      { name: "voices", type: "SpeechSynthesisVoice[]", defaultValue: "[]", description: "Available browser voices loaded asynchronously" },
    ],
    hasPlayground: true,
  },
  {
    id: "reactjs-accordion-ui",
    npmName: "reactjs-accordion-ui",
    displayName: "reactjs-accordion-ui",
    category: "React",
    tagline: "Accessible, customizable accordion component for React & TypeScript.",
    description:
      "A lightweight WAI-ARIA compliant React accordion supporting single or multi-open modes, keyboard navigation (Enter/Space), custom expand/collapse icons, disabled items, and zero-config scoped styles.",
    fallbackVersion: "1.2.0",
    installCmd: "npm install reactjs-accordion-ui",
    githubUrl: "https://github.com/SubramanyaKS/reactjs-accordion-ui",
    npmUrl: "https://www.npmjs.com/package/reactjs-accordion-ui",
    tags: ["React 18/19", "UI Component", "Accessible", "TypeScript"],
    highlights: [
      "Full WAI-ARIA accessibility with native <button> headers and keyboard navigation",
      "Supports single-open (allowMultiple={false}) and multi-open modes",
      "Custom expand/collapse icons, colors, defaultOpenIndices, and disabled items",
      "Zero CSS imports — scoped styles are injected automatically",
    ],
    codeExample: `import { ReactAccordion } from "reactjs-accordion-ui";

const items = [
  { title: "What is reactjs-accordion-ui?", content: "An accessible React accordion." },
  { title: "Supports JSX content?", content: <strong>Yes, any ReactNode works!</strong> },
];

export function FAQ() {
  return (
    <ReactAccordion
      items={items}
      allowMultiple={false}
      defaultOpenIndices={[0]}
    />
  );
}`,
    optionsTitle: "Component Props",
    options: [
      { name: "items", type: "AccordionItem[]", defaultValue: "required", description: "Array of { title, content, id?, disabled? }" },
      { name: "allowMultiple", type: "boolean", defaultValue: "true", description: "Allow multiple sections open at once" },
      { name: "defaultOpenIndices", type: "number[]", defaultValue: "[]", description: "Initially expanded item indices" },
      { name: "onToggle", type: "(open: number[]) => void", defaultValue: "—", description: "Fired when open sections change" },
      { name: "headerBackgroundColor", type: "string", defaultValue: '"#f5f5f5"', description: "Header background color" },
      { name: "expandIcon / collapseIcon", type: "ReactNode", defaultValue: '"▾"', description: "Custom icons for collapsed/expanded states" },
    ],
    hasPlayground: true,
  },
  {
    id: "fetch-retry-logic",
    npmName: "fetch-retry-logic",
    displayName: "fetch-retry-logic",
    category: "Utility",
    tagline: "Zero-dependency Fetch wrapper with exponential backoff, jitter & Retry-After.",
    description:
      "Wraps the native Fetch API to automatically retry transient network failures and 408/429/5xx HTTP errors using exponential backoff with jitter, maxBackoff clamping, Retry-After header parsing, and AbortSignal support.",
    fallbackVersion: "1.1.0",
    installCmd: "npm install fetch-retry-logic",
    githubUrl: "https://github.com/SubramanyaKS/fetch-retry-logic",
    npmUrl: "https://www.npmjs.com/package/fetch-retry-logic",
    tags: ["Fetch", "Zero-Dep", "Resilience", "TypeScript"],
    highlights: [
      "Zero dependencies — built directly on the native Fetch API",
      "Exponential backoff with randomized jitter and maxBackoff cap",
      "Honors numeric and HTTP-date Retry-After headers on 429 responses",
      "Abortable wait between retries via standard AbortSignal",
    ],
    codeExample: `import { fetchRetry } from "fetch-retry-logic";

const response = await fetchRetry("https://api.example.com/data", {
  method: "GET",
  retry: {
    retries: 4,
    backoff: 500,
    jitter: true,
    maxBackoff: 15000,
    retryOn: [408, 429, 500, 502, 503, 504],
  },
});

const data = await response.json();`,
    optionsTitle: "Retry Options",
    options: [
      { name: "retries", type: "number", defaultValue: "3", description: "Maximum number of retry attempts" },
      { name: "backoff", type: "number", defaultValue: "1000", description: "Base delay in ms (doubles each retry)" },
      { name: "jitter", type: "boolean", defaultValue: "true", description: "Adds random jitter to prevent retry storms" },
      { name: "maxBackoff", type: "number", defaultValue: "30000", description: "Upper bound on retry delay in ms" },
      { name: "retryOn", type: "number[]", defaultValue: "[408,429,500,502,503,504]", description: "HTTP status codes that trigger retries" },
    ],
  },
  {
    id: "openweathermap-fetcher",
    npmName: "openweathermap-fetcher",
    displayName: "openweathermap-fetcher",
    category: "Utility",
    tagline: "Zero-dependency, fully typed OpenWeatherMap API client with TTL caching.",
    description:
      "Built on native Fetch for Node.js 18+, Edge runtimes, and browsers. Provides fully typed current weather and 5-day forecast methods with metric/imperial units, localization, timeouts, AbortSignal, and optional in-memory TTL caching.",
    fallbackVersion: "1.2.0",
    installCmd: "npm install openweathermap-fetcher",
    githubUrl: "https://github.com/SubramanyaKS/openweathermap-fetcher",
    npmUrl: "https://www.npmjs.com/package/openweathermap-fetcher",
    tags: ["Weather API", "Zero-Dep", "TypeScript", "Fetch"],
    highlights: [
      "Zero dependencies — uses native Fetch API instead of Axios",
      "Fully typed WeatherResponse, ForecastResponse, and OpenWeatherError",
      "Supports metric/imperial/standard units, lang, timeouts, and optional TTL cache",
      "Accepts both numeric and string coordinates plus OpenWeatherMap.getIconUrl()",
    ],
    codeExample: `import { OpenWeatherMap } from "openweathermap-fetcher";

const weather = new OpenWeatherMap({
  apiKey: process.env.OPENWEATHER_API_KEY!,
  units: "metric",
  cacheTtlMs: 5 * 60_000,
});

const data = await weather.fetchWeatherDataByCityName("Bengaluru");
console.log(\`\${data.name}: \${data.main.temp}°C\`);`,
    optionsTitle: "Client Options",
    options: [
      { name: "apiKey", type: "string", defaultValue: "required", description: "Your OpenWeatherMap API key" },
      { name: "units", type: '"standard" | "metric" | "imperial"', defaultValue: '"standard"', description: "Temperature and wind units" },
      { name: "lang", type: "string", defaultValue: "—", description: "Localized description language code" },
      { name: "timeoutMs", type: "number", defaultValue: "10000", description: "Request timeout in milliseconds" },
      { name: "cacheTtlMs", type: "number", defaultValue: "0", description: "In-memory cache TTL in ms (0 = disabled)" },
    ],
  },
  {
    id: "create-basic-web",
    npmName: "create-basic-web",
    displayName: "create-basic-web",
    category: "CLI",
    tagline: "Zero-bloat CLI to scaffold vanilla, Tailwind CDN, or multi-page static sites.",
    description:
      "Fast static web project scaffolder with 3 built-in templates (vanilla, tailwind, multipage), --yes and --git flags, safe non-overwrite file creation, and only 1 tiny runtime dependency for instant npx runs.",
    fallbackVersion: "1.1.0",
    installCmd: "npx create-basic-web my-project",
    githubUrl: "https://github.com/SubramanyaKS/create-basic-web",
    npmUrl: "https://www.npmjs.com/package/create-basic-web",
    tags: ["CLI", "Scaffold", "Tailwind", "HTML/CSS/JS"],
    highlights: [
      "3 built-in templates: vanilla (HTML/CSS/JS), tailwind (CDN landing), and multipage",
      "Ultra-lightweight 5.5 kB package with only 1 tiny dependency (picocolors)",
      "Supports --template, --yes, --git, and safely skips existing files",
    ],
    codeExample: `# Default vanilla HTML/CSS/JS starter
npx create-basic-web my-project

# Tailwind CSS landing starter
npx create-basic-web my-landing --template tailwind

# Multi-page site + git init
npx create-basic-web my-site -t multipage --git`,
    optionsTitle: "CLI Options",
    options: [
      { name: "[project-name]", type: "string", defaultValue: "interactive prompt", description: "Target directory name to scaffold" },
      { name: "-t, --template <name>", type: '"vanilla" | "tailwind" | "multipage"', defaultValue: '"vanilla"', description: "Starter template to generate" },
      { name: "-y, --yes", type: "boolean", defaultValue: "false", description: "Skip prompts and use defaults" },
      { name: "--git", type: "boolean", defaultValue: "false", description: "Initialize a git repository" },
      { name: "-h, --help", type: "boolean", defaultValue: "false", description: "Show CLI help message" },
    ],
  },
];
