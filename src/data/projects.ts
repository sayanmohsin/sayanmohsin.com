export type LinkType = "github" | "website" | "npm" | "crate" | "appstore" | "playstore" | "download"

export interface ProjectLink {
  type: LinkType
  url: string
  label?: string
}

export type TechnologyRole = "runtime" | "framework" | "storage" | "protocol" | "deployment" | "sdk" | "library" | "client"
export type IntegrationMode = "production" | "local" | "optional" | "planned"

export interface ProjectTechnology {
  name: string
  role: TechnologyRole
  mark: string
}

export interface ProjectIntegration {
  targetSlug: string
  label: string
  mode: IntegrationMode
  description: string
}

export interface Project {
  slug: string
  name: string
  tagline: string
  description: string
  fullDescription: string
  emoji: string
  links?: ProjectLink[]
  featured: boolean
  status: string
  release?: { version: string; label: string; url: string }
  relatedSlugs?: string[]
  tags: string[]
  technologies: ProjectTechnology[]
  integrations?: ProjectIntegration[]
  highlights?: string[]
  accent?: string
  metrics?: { value: string; label: string }[]
  downloadManifestUrl?: string
}

export const projects: Project[] = [
  {
    slug: "thingd",
    name: "thingd",
    tagline: "An open-source object-first data engine",
    description: "A Rust data engine with persistent storage, queues, events, search, and MCP access for applications and agents.",
    fullDescription: "thingd brings storage and common application primitives together in a Rust engine. It supports objects, queues, events, graph links, search, and MCP access for applications and agents. TypeScript and Node.js packages provide clients for different environments, and a CLI handles administration and diagnostics. RocksDB is the default durable backend; ThingDB also provides experimental in-memory modes. The project is in active development and is not yet production-ready.",
    emoji: "🗄️",
    links: [
      { type: "github", url: "https://github.com/sayanmohsin/thingd" },
      { type: "website", url: "https://engine.thingd.cloud" },
      { type: "website", url: "https://thingd.cloud" },
      { type: "npm", url: "https://www.npmjs.com/package/@thingd/sdk", label: "@thingd/sdk on npm" },
      { type: "npm", url: "https://www.npmjs.com/package/@thingd/client", label: "@thingd/client on npm" },
      { type: "npm", url: "https://www.npmjs.com/package/@thingd/native", label: "@thingd/native on npm" },
      { type: "npm", url: "https://www.npmjs.com/package/@thingd/cli", label: "@thingd/cli on npm" },
      { type: "crate", url: "https://crates.io/crates/thingd", label: "thingd on crates.io" },
      { type: "website", url: "https://docs.rs/thingd", label: "Rust API docs" },
    ],
    featured: true,
    status: "early prototype",
    release: { version: "0.96.0", label: "SDK on npm", url: "https://www.npmjs.com/package/@thingd/sdk" },
    tags: ["open source", "data engine", "agent tools"],
    technologies: [
      { name: "Rust", role: "runtime", mark: "rs" },
      { name: "TypeScript / Node.js", role: "sdk", mark: "ts" },
      { name: "RocksDB", role: "storage", mark: "db" },
      { name: "ThingDB (experimental)", role: "storage", mark: "td" },
      { name: "Tantivy", role: "library", mark: "ta" },
    ],
    highlights: [
      "Persistent object, event, queue, graph, and search primitives in a Rust core",
      "Tantivy-backed full-text search and vector-ready retrieval",
      "Node.js SDK with memory, native, cloud, and browser-facing clients",
      "MCP access through the SDK and Rust sidecar",
    ],
    accent: "#a3461c",
    relatedSlugs: ["clipbuf", "dartcam", "goodone-watch"],
    metrics: [{ value: "Rust", label: "engine" }, { value: "MCP", label: "agent access" }],
  },
  {
    slug: "thingd-cloud",
    name: "thingd Cloud",
    tagline: "A cloud workspace built around thingd",
    description: "A developing cloud platform for managing thingd projects, exploring data, and connecting tools through MCP.",
    fullDescription: "thingd Cloud is the hosted platform being built around the open-source thingd engine. It brings project and API-key management together with Studio, dashboards, and an MCP gateway. Its product direction also includes Sync, Charts, Tada, and Publish. These areas are at different stages of development and validation; the broader platform is not yet production-ready.",
    emoji: "☁️",
    links: [{ type: "website", url: "https://thingd.cloud" }],
    featured: false,
    status: "private prototype",
    tags: ["hosted control plane", "MCP gateway", "Studio"],
    technologies: [
      { name: "TypeScript", role: "runtime", mark: "ts" },
      { name: "NestJS / Fastify", role: "framework", mark: "nf" },
      { name: "React / Vite", role: "framework", mark: "rv" },
      { name: "PostgreSQL / MySQL", role: "storage", mark: "db" },
      { name: "Docker", role: "deployment", mark: "dk" },
    ],
    integrations: [
      { targetSlug: "thingd", label: "engine", mode: "production", description: "The hosted control plane connects configured runtimes to the open-source Thingd engine." },
    ],
    highlights: [
      "Project, instance, and API-key management",
      "MCP gateway for configured thingd runtimes",
      "Studio and dashboards for working with data",
      "Sync, Charts, Tada, and Publish are evolving product areas",
    ],
    accent: "#a3461c",
    relatedSlugs: ["thingd"],
    metrics: [{ value: "Studio", label: "workspace" }, { value: "MCP", label: "tool access" }],
  },
  {
    slug: "arqen",
    name: "Arqen",
    tagline: "A Rust-first toolkit for application backends",
    description: "A Tokio, Axum, and Tower toolkit for typed tools, durable jobs, manifests, and explicit storage boundaries.",
    fullDescription: "Arqen gives Rust applications a shared foundation for HTTP services, typed tools, durable jobs, and storage. It builds on Tokio, Tower, and Axum, with feature-gated modules for migrations, maintenance, and connectors. Applications can use optional native or HTTP Thingd adapters; native compatibility is tied to a validated version range. GoodOne Watch uses Arqen’s public APIs.",
    emoji: "◈",
    links: [
      { type: "github", url: "https://github.com/sayanmohsin/arqen", label: "GitHub" },
      { type: "website", url: "https://sayanmohsin.github.io/arqen/", label: "documentation" },
      { type: "crate", url: "https://crates.io/crates/arqen", label: "arqen on crates.io" },
      { type: "website", url: "https://docs.rs/arqen", label: "Rust API docs" },
      { type: "website", url: "https://dev.to/sayanmohsin/why-i-built-arqen-giving-backend-infrastructure-a-clear-home-in-rust-429l", label: "Dev.to article" },
    ],
    featured: true,
    status: "in active use",
    release: { version: "0.23.0", label: "GitHub release", url: "https://github.com/sayanmohsin/arqen/releases/tag/arqen-v0.23.0" },
    tags: ["backend toolkit", "typed tools", "durable jobs"],
    technologies: [
      { name: "Rust", role: "runtime", mark: "rs" },
      { name: "Tokio", role: "runtime", mark: "to" },
      { name: "Axum / Tower", role: "framework", mark: "at" },
    ],
    integrations: [
      { targetSlug: "thingd", label: "storage adapters", mode: "optional", description: "Native and HTTP Thingd adapters are feature-gated; compatibility is validated against a pinned range." },
      { targetSlug: "goodone-watch", label: "backend foundation", mode: "production", description: "GoodOne Watch uses Arqen's HTTP, health, storage, and application-boundary APIs." },
    ],
    highlights: [
      "Tokio, Axum, Tower, and tracing foundation for Rust services",
      "Typed tools with structured inputs, outputs, permissions, and audit metadata",
      "Durable jobs with retries, leases, idempotency, and dead letters",
      "Native Thingd compatibility is feature-gated and operationally explicit",
    ],
    accent: "#633a87",
    relatedSlugs: ["goodone-watch", "thingd", "open-envault"],
    metrics: [{ value: "Rust", label: "backend toolkit" }, { value: "optional", label: "thingd adapters" }],
  },
  {
    slug: "nice-code",
    name: "Nice Code",
    tagline: "Engineering guardrails with evidence",
    description: "A Rust-powered review tool and Node-compatible CLI for finding recurring engineering risks in human- and AI-written code.",
    fullDescription: "Nice Code helps developers review recurring risks in both human- and AI-written code. Its Rust analysis engine looks at areas such as async work, error handling, persistence, and operational context, then reports findings with source evidence. A Node-compatible CLI makes it easy to run alongside a project’s existing checks.",
    emoji: "✓",
    links: [
      { type: "github", url: "https://github.com/sayanmohsin/nice-code", label: "GitHub" },
      { type: "website", url: "https://sayanmohsin.github.io/nice-code/", label: "documentation" },
      { type: "npm", url: "https://www.npmjs.com/package/@sayanmohsin/nice-code", label: "@sayanmohsin/nice-code on npm" },
      { type: "download", url: "https://github.com/sayanmohsin/nice-code/releases/latest", label: "GitHub Releases" },
      { type: "website", url: "https://dev.to/sayanmohsin/when-code-looks-fine-but-isnt-building-nice-code-for-evidence-based-review-212b", label: "Dev.to article" },
    ],
    featured: true,
    status: "open source",
    release: { version: "0.4.1", label: "npm release", url: "https://www.npmjs.com/package/@sayanmohsin/nice-code" },
    tags: ["static analysis", "engineering guardrails", "developer tooling"],
    technologies: [
      { name: "Rust", role: "runtime", mark: "rs" },
      { name: "Node.js", role: "runtime", mark: "js" },
      { name: "CLI", role: "client", mark: "cli" },
      { name: "Tree-sitter", role: "library", mark: "ts" },
    ],
    integrations: [
      { targetSlug: "thingd", label: "engineering checks", mode: "local", description: "Nice Code is used as a repository-local quality gate while developing the Thingd engine and packages." },
      { targetSlug: "arqen", label: "engineering checks", mode: "local", description: "Arqen uses Nice Code as an explicit repository check alongside Rust and documentation validation." },
    ],
    highlights: [
      "Rust analysis engine with a Node-compatible public launcher",
      "Source-backed findings for async, operations, persistence, security, and performance claims",
      "CI-friendly output with compact reports, baselines, and native-tool status separation",
      "Verified platform binaries distributed through GitHub Releases and npm",
    ],
    accent: "#397363",
    relatedSlugs: ["thingd", "arqen", "open-envault"],
    metrics: [{ value: "Rust", label: "analysis engine" }, { value: "CLI", label: "review workflow" }],
  },
  {
    slug: "open-envault",
    name: "open-envault",
    tagline: "Local-first, SOPS-compatible secrets for Git and Rust",
    description: "An open-source secrets tool that keeps ciphertext in Git and private age keys on your machines, injecting secrets into child processes only at runtime.",
    fullDescription: "open-envault helps teams keep encrypted configuration in Git while keeping private keys on their own machines. Its oenv CLI checks configuration and injects secrets into child processes when needed. The encrypted files are compatible with SOPS and age, and the project also provides Node and Rust integrations.",
    emoji: "🔐",
    links: [
      { type: "github", url: "https://github.com/sayanmohsin/open-envault", label: "GitHub" },
      { type: "crate", url: "https://crates.io/crates/open-envault", label: "open-envault on crates.io" },
      { type: "website", url: "https://docs.rs/open-envault", label: "Rust API docs" },
      { type: "npm", url: "https://www.npmjs.com/package/open-envault", label: "open-envault on npm" },
      { type: "download", url: "https://github.com/sayanmohsin/open-envault/releases", label: "GitHub Releases" },
    ],
    featured: false,
    status: "open source",
    release: { version: "0.4.1", label: "npm release", url: "https://www.npmjs.com/package/open-envault" },
    tags: ["open source", "secrets", "developer tooling"],
    technologies: [
      { name: "Rust", role: "runtime", mark: "rs" },
      { name: "TypeScript", role: "sdk", mark: "ts" },
      { name: "SOPS / age", role: "protocol", mark: "sa" },
      { name: "CLI", role: "client", mark: "cli" },
    ],
    highlights: [
      "SOPS 3.13 age byte-compatible encryption with no sops/rage needed at runtime",
      "Git-native layout: ciphertext and recipients in Git, private keys never leave your machines",
      "Fail-closed CLI with redacted diagnostics, schema validation, and zeroized memory-only secrets",
      "oenv exec runtime injection plus TypeScript and Rust APIs for Node, NestJS, and Arqen",
    ],
    accent: "#397363",
    relatedSlugs: ["arqen", "thingd", "nice-code"],
    metrics: [{ value: "SOPS", label: "compatible" }, { value: "CLI", label: "runtime injection" }],
  },
  {
    slug: "go-feather-route",
    name: "Go Feather Route",
    tagline: "A small OpenAI-compatible model gateway",
    description: "A Go gateway for provider routing, aliases, authentication, retries, streaming, and operational health checks.",
    fullDescription: "Go Feather Route gives applications one place to route OpenAI-compatible chat and embedding requests. It handles provider credentials, model aliases, retries, streaming, and operational health checks. The current development source also includes an opt-in typed decision API and a Go library. It can run as a service or Docker image; a future Thingd integration is separate from the gateway.",
    emoji: "⇄",
    links: [
      { type: "github", url: "https://github.com/sayanmohsin/go-feather-route", label: "GitHub" },
      { type: "website", url: "https://sayanmohsin.github.io/go-feather-route/", label: "documentation" },
      { type: "website", url: "https://sayanmohsin.github.io/go-feather-route/api", label: "API reference" },
      { type: "website", url: "https://hub.docker.com/r/sayanmohsin/go-feather-route", label: "Docker image" },
    ],
    featured: true,
    status: "open source",
    release: { version: "0.1.7", label: "Go module tag", url: "https://github.com/sayanmohsin/go-feather-route/tree/v0.1.7" },
    tags: ["model gateway", "routing", "streaming"],
    technologies: [
      { name: "Go 1.27", role: "runtime", mark: "go" },
      { name: "Docker", role: "deployment", mark: "dk" },
    ],
    highlights: [
      "OpenAI-compatible chat and embeddings with provider base URLs and aliases",
      "Bearer auth, request limits, retries, timeouts, and bounded concurrent work",
      "JSON and Server-Sent Events responses with client cancellation",
      "Opt-in typed decisions and a Go library alongside the gateway",
    ],
    accent: "#397363",
    relatedSlugs: [],
    metrics: [{ value: "Go", label: "gateway and library" }, { value: "SSE", label: "streaming" }],
  },
  {
    slug: "goodone-watch",
    name: "GoodOne Watch",
    tagline: "Find your next good one.",
    description: "A cross-platform watch companion for availability, personal libraries, progress, ratings, and recommendations.",
    fullDescription: "GoodOne Watch helps people find and keep track of movies and series. It brings availability by country, service, language, and season together with a personal library, progress, ratings, notes, and recommendations. The project uses an Expo and React Native client with a Rust backend built on Arqen and a separate Thingd HTTP boundary. It is still in progress.",
    emoji: "🎬",
    links: [
      { type: "website", url: "https://goodone.watch", label: "goodone.watch" },
    ],
    featured: false,
    status: "in progress",
    tags: ["watch companion", "availability", "recommendations"],
    technologies: [
      { name: "Expo / React Native", role: "framework", mark: "rn" },
      { name: "TypeScript", role: "runtime", mark: "ts" },
      { name: "Rust", role: "runtime", mark: "rs" },
    ],
    integrations: [
      { targetSlug: "arqen", label: "backend foundation", mode: "production", description: "The Rust backend uses Arqen's public HTTP, logging, and application-boundary APIs." },
      { targetSlug: "thingd", label: "HTTP persistence", mode: "production", description: "The production architecture uses a separate Thingd HTTP service for user and catalog state." },
      { targetSlug: "thingd", label: "native development mode", mode: "local", description: "Local builds can enable native Thingd, migration, maintenance, and connector features." },
    ],
    highlights: [
      "Country-, service-, and language-aware availability with honest unknown states",
      "Season-level availability for series whose providers do not line up",
      "User-scoped watch state, progress, ratings, notes, likes, and dislikes",
      "TMDB and OMDb enrich a normalized catalog without becoming the user-state source",
    ],
    accent: "#633a87",
    relatedSlugs: ["arqen", "thingd"],
    metrics: [{ value: "3", label: "platform targets" }, { value: "season", label: "level availability" }],
  },
  {
    slug: "clipbuf",
    name: "clipbuf",
    tagline: "A private clipboard manager with optional cloud sync",
    description: "A private-beta desktop and web product for local clipboard history, search, pinning, and premium cross-device features.",
    fullDescription: "clipbuf keeps clipboard history close at hand: search it, pin useful items, and paste them again. The desktop app stores history locally, while the web app connects to a hosted cloud path. The private beta also explores premium features such as cross-device sync, natural-language search, and link sharing.",
    emoji: "📋",
    featured: false,
    status: "private beta",
    tags: ["desktop", "clipboard", "cloud sync"],
    technologies: [
      { name: "Tauri 2 / Svelte 5", role: "framework", mark: "ts" },
      { name: "React / Vite", role: "framework", mark: "rv" },
      { name: "TypeScript", role: "runtime", mark: "ts" },
      { name: "Rust", role: "runtime", mark: "rs" },
      { name: "Tailwind CSS", role: "library", mark: "tw" },
    ],
    integrations: [
      { targetSlug: "thingd", label: "local storage", mode: "production", description: "The desktop product uses a local Thingd-backed store for clipboard history." },
      { targetSlug: "thingd-cloud", label: "premium cloud path", mode: "optional", description: "Web and premium features use the hosted cloud path for sync and shared capabilities." },
    ],
    highlights: [
      "Local clipboard capture, full-text search, pinning, and paste-on-select",
      "Tauri/Svelte desktop app plus a React/Vite web product",
      "Free local use with premium cross-device sync, natural-language search, and link sharing",
      "Private beta with desktop and web experiences",
    ],
    accent: "#633a87",
    downloadManifestUrl: "https://storage.googleapis.com/clipbuf-releases/versions.json",
    relatedSlugs: ["thingd", "thingd-cloud"],
    metrics: [{ value: "desktop", label: "local history" }, { value: "optional", label: "cloud sync" }],
  },
  {
    slug: "dartcam",
    name: "dartcam",
    tagline: "Snap a board or tap to score.",
    description: "A Flutter dart scorer with on-device camera detection, manual scoring, event-sourced matches, and optional sync.",
    fullDescription: "DartCam helps players score matches with a camera or a manual dartboard picker. It uses an on-device TFLite model for dart and board detection, and stores matches and player statistics locally through embedded Thingd. Optional sync sends aggregate results using an email-scoped identifier. The Flutter app targets Android and iOS and is in beta.",
    emoji: "🎯",
    links: [
      { type: "github", url: "https://github.com/sayanmohsin/dartcam" },
      { type: "download", url: "https://github.com/sayanmohsin/dartcam/releases", label: "GitHub Releases" },
    ],
    featured: false,
    status: "beta",
    release: { version: "0.2.0-beta", label: "GitHub release", url: "https://github.com/sayanmohsin/dartcam/releases/tag/v0.2.0-beta" },
    tags: ["dart scoring", "camera detection", "mobile"],
    technologies: [
      { name: "Flutter / Dart", role: "framework", mark: "fl" },
      { name: "Camera", role: "library", mark: "cam" },
      { name: "TFLite / DeepDarts", role: "library", mark: "ml" },
      { name: "flutter_rust_bridge", role: "library", mark: "frb" },
      { name: "RocksDB", role: "storage", mark: "db" },
    ],
    integrations: [
      { targetSlug: "thingd", label: "embedded persistence", mode: "production", description: "Local match history and player data use embedded Thingd/RocksDB through the Rust bridge." },
      { targetSlug: "thingd-cloud", label: "aggregate sync", mode: "optional", description: "Optional cloud sync pushes aggregate match results using an email-scoped identifier." },
    ],
    highlights: [
      "On-device TFLite DeepDarts detection with manual scoring fallback",
      "301, 501, 701, and 1001 modes with turn, bust, and double-out rules",
      "2–8 player matches with event-sourced local persistence",
      "Optional aggregate sync alongside local match history",
    ],
    accent: "#a3461c",
    relatedSlugs: ["thingd", "thingd-cloud"],
    metrics: [{ value: "2–8", label: "players" }, { value: "on-device", label: "camera detection" }],
  },
]

const projectSlugs = new Set(projects.map((project) => project.slug))
for (const project of projects) {
  if (!project.status || project.technologies.length === 0) {
    throw new Error(`Project ${project.slug} must define status and technologies`)
  }
  for (const integration of project.integrations ?? []) {
    if (!projectSlugs.has(integration.targetSlug)) {
      throw new Error(`Project ${project.slug} references missing integration target ${integration.targetSlug}`)
    }
  }
}
