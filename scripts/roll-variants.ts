#!/usr/bin/env tsx
/**
 * roll-variants.ts — REAL, projectId-seeded structural variant roll.
 *
 * WHY THIS EXISTS
 * ---------------
 * Header / footer / section variant selection used to be LLM judgment ("pick
 * one from the candidates", "deterministic hash on brand slug"). An LLM can't
 * actually compute a hash, so it converged on the universal default —
 * `pill-floating` is a candidate in EVERY industry list, so nearly every build
 * got it, and the footer picker keyed on archetype/style so similar archetypes
 * got the same footer. Result: ~5 builds in a row with the same header + footer.
 *
 * This replaces judgment with arithmetic. It rolls a concrete pick from the
 * industry-appropriate candidate set using `hash(projectId + axis) % candidates`.
 * Because the seed is KODAGEN_PROJECT_ID — unique per build — every build gets a
 * different, but still industry-appropriate, structural mix. Each axis is salted
 * with its own name so the header roll and footer roll are independent.
 *
 * USAGE
 * -----
 *   # Roll the standard structural axes (header + footer) for an industry:
 *   npx tsx scripts/roll-variants.ts roll "<industry>"
 *     → prints JSON { headerVariant, footerVariant } to write into lib/site-config.ts
 *
 *   # Generic seeded index for ANY section catalog (services/process/hero-overlay/…):
 *   npx tsx scripts/roll-variants.ts index <axisName> <variantCount>
 *     → prints a single integer in [0, variantCount) — use it to index that
 *       catalog's variant list instead of "picking by feel".
 *
 * The seed is read from $KODAGEN_PROJECT_ID (injected into every build sandbox).
 * A `--seed=<id>` flag overrides it (testing). Same projectId ⇒ same roll
 * (reproducible within a build / on re-attach); different projectId ⇒ different roll.
 */

// ── Header candidates per industry (mirrors references/header-variants.md) ──
// Keep in sync with that table. Free-text industries are normalized to these
// keys by keyword match below; anything unmatched falls back to `_default`.
const HEADER_CANDIDATES: Record<string, string[]> = {
  tech: ["pill-floating", "glass-plasma", "command-bar", "macbook-frame"],
  fintech: ["glass-plasma", "split-edges", "command-bar", "pill-floating"],
  luxury: ["split-edges", "transparent-ghost", "burger-only", "fullscreen-overlay"],
  healthcare: ["transparent-ghost", "pill-floating", "split-edges"],
  wellness: ["transparent-ghost", "pill-floating", "fullscreen-overlay"],
  hr: ["pill-floating", "command-bar", "split-edges"],
  ecommerce: ["split-edges", "transparent-ghost", "pill-floating"],
  fashion: ["burger-only", "fullscreen-overlay", "split-edges", "center-logo-split"],
  industrial: ["split-edges", "command-bar", "pill-floating"],
  games: ["bottom-dock", "glass-plasma", "fullscreen-overlay"],
  creative: ["fullscreen-overlay", "burger-only", "bottom-dock"],
  art: ["burger-only", "fullscreen-overlay", "transparent-ghost"],
  aiproduct: ["glass-plasma", "command-bar", "pill-floating"],
  automation: ["command-bar", "pill-floating", "macbook-frame"],
  environmental: ["transparent-ghost", "split-edges", "pill-floating"],
  community: ["glass-plasma", "bottom-dock", "pill-floating"],
  creativetools: ["bottom-dock", "macbook-frame", "fullscreen-overlay"],
  kids: ["multi-color-pill-cluster", "bottom-dock", "pill-floating"],
  _default: ["pill-floating", "split-edges", "transparent-ghost", "command-bar", "glass-plasma"],
};

// Footer variants — the SHIPPED set (templates/shared/footers/ + Footer.tsx
// picker). Keep in sync with FOOTER_VARIANTS in headers/footers picker. Footers
// are layout choices rather than industry-bound, so we roll across all of them
// for maximal per-build spread.
const FOOTER_VARIANTS = ["FT1", "FT2", "FT3", "FT4", "FT5"];

// Scene staging (references/scene-banks.md) — SC1–SC5. SC1 is the static/no-move
// option; premium (voice_family V1) brands skip it. Both observed builds rolled
// SC3 by LLM judgment → converged; rolling it fixes that.
const SCENE_VARIANTS = ["SC1", "SC2", "SC3", "SC4", "SC5"];
const SCENE_VARIANTS_PREMIUM = ["SC2", "SC3", "SC4", "SC5"]; // V1 → no static SC1

// Frame-scrub loading overlay (ScrollCanvas.tsx) — free-roll, only applies when
// a ScrollCanvas frame-scrub hero is used.
const LOADING_VARIANTS = ["L1", "L2", "L3"];

/** Normalize a free-text industry string to a HEADER_CANDIDATES key. */
function industryKey(raw: string): string {
  const s = raw.toLowerCase();
  const has = (...kw: string[]) => kw.some((k) => s.includes(k));
  if (has("spa", "wellness", "yoga", "massage", "meditation")) return "wellness";
  if (has("clinic", "health", "medical", "dental", "hospital", "therapy")) return "healthcare";
  if (has("fintech", "crypto", "invest", "bank", "trading", "defi")) return "fintech";
  if (has("yacht", "luxury", "hotel", "resort", "fine dining", "jewel", "watch", "private aviation", "couture", "members club")) return "luxury";
  if (has("ai product", "llm", "chatbot", "gpt", "agent")) return "aiproduct";
  if (has("automation", "workflow", "no-code", "integration")) return "automation";
  if (has("saas", "platform", "developer", "api", "software", "tech", "ai ", "cloud", "data")) return "tech";
  if (has("hr", "recruit", "hiring", "workplace", "payroll")) return "hr";
  if (has("ecommerce", "e-commerce", "shop", "retail", "cpg", "product", "store", "consumer goods")) return "ecommerce";
  if (has("fashion", "apparel", "beauty", "cosmetic", "clothing")) return "fashion";
  if (has("industrial", "energy", "manufacturing", "logistics", "b2b", "construction")) return "industrial";
  if (has("game", "gaming", "studio game", "esports")) return "games";
  if (has("agency", "creative agency", "marketing", "branding")) return "creative";
  if (has("gallery", "museum", "exhibition")) return "art";
  if (has("environment", "outdoor", "sustainab", "climate", "green", "nature")) return "environmental";
  if (has("community", "web3", "dao", "social")) return "community";
  if (has("design tool", "designer", "creative tool")) return "creativetools";
  if (has("kids", "family", "children", "toy", "entertain")) return "kids";
  return "_default";
}

// ── Seeded hashing — djb2, stable across runs/processes ──
function hashString(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
  return h >>> 0;
}
function pick<T>(arr: T[], seed: string): T {
  return arr[hashString(seed) % arr.length];
}

function getSeed(argv: string[]): string {
  const flag = argv.find((a) => a.startsWith("--seed="));
  if (flag) return flag.slice("--seed=".length);
  const env = process.env.KODAGEN_PROJECT_ID;
  if (env && env.trim()) return env.trim();
  // No projectId? Fall back to a fixed seed so output is at least defined, but
  // warn — without a unique seed every build rolls identically (the bug we fix).
  console.error("⚠ roll-variants: KODAGEN_PROJECT_ID not set and no --seed= given — picks will NOT vary per build.");
  return "no-seed";
}

function main() {
  const [, , cmd, ...rest] = process.argv;
  const seed = getSeed(process.argv);

  if (cmd === "index") {
    const axis = rest[0] ?? "axis";
    const count = parseInt(rest[1] ?? "0", 10);
    if (!Number.isFinite(count) || count <= 0) {
      console.error("usage: roll-variants.ts index <axisName> <variantCount>");
      process.exit(2);
    }
    // Deterministic, axis-salted index into a catalog of `count` variants.
    process.stdout.write(String(hashString(`${seed}|${axis}`) % count) + "\n");
    return;
  }

  // Default: "roll" the standard structural axes for an industry.
  const industry = (cmd === "roll" ? rest[0] : cmd) ?? "";
  const premium = process.argv.includes("--premium"); // voice_family V1 / luxury
  const key = industryKey(industry);
  const sceneSet = premium ? SCENE_VARIANTS_PREMIUM : SCENE_VARIANTS;
  const out = {
    seed,
    industry: industry || "(unspecified)",
    industryKey: key,
    premium,
    headerVariant: pick(HEADER_CANDIDATES[key] ?? HEADER_CANDIDATES._default, `${seed}|header`),
    footerVariant: pick(FOOTER_VARIANTS, `${seed}|footer`),
    sceneVariant: pick(sceneSet, `${seed}|scene`),
    loadingVariant: pick(LOADING_VARIANTS, `${seed}|loading`),
  };
  console.log(JSON.stringify(out, null, 2));
}

main();
