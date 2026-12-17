#!/usr/bin/env node
/**
 * Rewrite Tailwind CSS v4 classes to their canonical form using Tailwind's
 * own canonicalizer: the exact call the Tailwind CSS IntelliSense
 * `suggestCanonicalClasses` lint makes
 * (designSystem.canonicalizeCandidates([cls], { rem })). Tailwind only returns
 * a different class when it generates the same CSS, so rewrites don't change
 * what renders.
 *
 * Run from the project root:
 *   node <skill>/scripts/canonicalize.mjs             dry run; exits 1 if anything to fix
 *   node <skill>/scripts/canonicalize.mjs --write     apply the rewrites
 *
 * Options:
 *   --css <file>     Tailwind entry stylesheet. Default: the first .css file
 *                    containing @import "tailwindcss".
 *   --src <a,b,...>  Folders to scan. Default: whichever of app, src,
 *                    components, pages, lib exist.
 *   --rem <px>       Root font size. Default 16 (match tailwindCSS.rootFontSize).
 *   --collapse       Also merge classes (w-full h-full -> size-full,
 *                    text-sm leading-relaxed -> text-sm/relaxed). Off by
 *                    default: the editor lint doesn't flag these, and
 *                    tailwindcss 4.2.1's collapse throws on some class sets
 *                    (those strings are skipped).
 *   --json           Print findings as JSON.
 *
 * Limits: scans quoted strings one line at a time, so a class list inside a
 * template literal that spans several lines is not touched.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

// ── args ────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const opt = (name) => {
  const i = argv.indexOf(name);
  return i !== -1 ? argv[i + 1] : undefined;
};
const root = process.cwd();
const WRITE = flag("--write");
const COLLAPSE = flag("--collapse");
const JSON_OUT = flag("--json");
const REM = Number(opt("--rem") ?? 16);

const SKIP_DIRS = new Set([
  "node_modules", ".next", ".git", "dist", "build", "out", ".turbo",
  ".vercel", "coverage", ".svelte-kit", ".astro", ".output",
]);
const EXTS = /\.(tsx|ts|jsx|js|mjs|cjs|html|vue|svelte|astro|mdx)$/;

function walk(dir, test, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, test, out);
    else if (test(p)) out.push(p);
  }
  return out;
}

function fail(msg) {
  console.error(`tailwind-canonical-classes: ${msg}`);
  process.exit(2);
}

// ── locate the Tailwind entry stylesheet ────────────────────────────────
let cssPath = opt("--css") ? join(root, opt("--css")) : null;
if (!cssPath) {
  const preferred = ["app/globals.css", "src/app/globals.css", "src/index.css", "src/styles/globals.css", "styles/globals.css", "src/app.css"]
    .map((p) => join(root, p))
    .filter(existsSync);
  const hasImport = (p) => /@import\s+["']tailwindcss["']/.test(readFileSync(p, "utf8"));
  cssPath = preferred.find(hasImport) ?? walk(root, (p) => p.endsWith(".css")).find(hasImport) ?? null;
}
if (!cssPath || !existsSync(cssPath)) fail('no stylesheet with @import "tailwindcss" found; pass --css <file>.');

// ── load Tailwind's design system from the project's own install ────────
const projectRequire = createRequire(join(root, "package.json"));
function resolveTailwindNode() {
  const tries = [
    () => projectRequire.resolve("@tailwindcss/node"),
    ...["@tailwindcss/postcss", "@tailwindcss/vite", "@tailwindcss/cli"].map(
      (pkg) => () => createRequire(projectRequire.resolve(pkg)).resolve("@tailwindcss/node"),
    ),
  ];
  for (const t of tries) {
    try {
      return t();
    } catch {
      /* try next */
    }
  }
  return null;
}
const tailwindNode = resolveTailwindNode();
if (!tailwindNode) fail("can't find @tailwindcss/node in this project. Is Tailwind v4 installed (npm install)?");

const { __unstable__loadDesignSystem } = await import(pathToFileURL(tailwindNode).href);
const ds = await __unstable__loadDesignSystem(readFileSync(cssPath, "utf8"), { base: dirname(cssPath) });
if (typeof ds.canonicalizeCandidates !== "function") {
  fail("this tailwindcss version has no canonicalizeCandidates(); upgrade to a recent v4 release.");
}

// ── canonicalize ────────────────────────────────────────────────────────
const cache = new Map();
function canonical(token) {
  if (cache.has(token)) return cache.get(token);
  let out = null;
  try {
    if (ds.parseCandidate(token).length) {
      const [c] = ds.canonicalizeCandidates([token], { rem: REM });
      if (c && c !== token) out = c;
    }
  } catch {
    /* not a class */
  }
  cache.set(token, out);
  return out;
}
const isClass = (token) => {
  try {
    return ds.parseCandidate(token).length > 0;
  } catch {
    return false;
  }
};

const srcDirs = (opt("--src")?.split(",") ?? ["app", "src", "components", "pages", "lib"])
  .map((d) => join(root, d.trim()))
  .filter((d) => existsSync(d));
if (!srcDirs.length) fail("no source folders found; pass --src <dir,...>.");

const files = [...new Set(srcDirs.flatMap((d) => walk(d, (p) => EXTS.test(p))))];
const LITERAL = /(["'`])((?:\\.|(?!\1)[^\\])*?)\1/g;
const findings = [];
const changedFiles = new Set();

for (const file of files) {
  const rel = relative(root, file);
  const lines = readFileSync(file, "utf8").split("\n");
  let fileChanged = false;

  lines.forEach((line, i) => {
    const edits = [];
    for (const m of line.matchAll(LITERAL)) {
      const content = m[2];
      if (!content.trim()) continue;
      const parts = content.split(/(\s+)/);
      let changed = false;

      // 1. one class at a time (what the editor lint flags)
      for (let k = 0; k < parts.length; k += 2) {
        const tok = parts[k];
        if (!tok) continue;
        const c = canonical(tok);
        if (c) {
          findings.push({ file: rel, line: i + 1, from: tok, to: c });
          parts[k] = c;
          changed = true;
        }
      }

      let next = parts.join("");

      // 2. optional: merge classes within the same string
      if (COLLAPSE && !content.includes("\n")) {
        const tokens = next.split(/\s+/).filter(Boolean);
        const classes = tokens.filter(isClass);
        if (classes.length > 1) {
          let merged = classes;
          try {
            merged = ds.canonicalizeCandidates(classes, { rem: REM, collapse: true });
          } catch {
            /* tailwind collapse bug on this set: leave it */
          }
          if (merged.length < classes.length) {
            const removed = classes.filter((t) => !merged.includes(t));
            const added = merged.filter((t) => !classes.includes(t));
            findings.push({ file: rel, line: i + 1, from: removed.join(" "), to: added.join(" "), collapse: true });
            const out = [];
            let placed = false;
            for (const t of tokens) {
              if (removed.includes(t)) {
                if (!placed) out.push(...added);
                placed = true;
              } else out.push(t);
            }
            const lead = next.match(/^\s*/)[0];
            const trail = next.match(/\s*$/)[0];
            next = lead + out.join(" ") + trail;
            changed = true;
          }
        }
      }

      if (changed) {
        const start = m.index + 1; // after the opening quote
        edits.push({ start, end: start + content.length, text: next });
      }
    }
    if (edits.length && WRITE) {
      for (const e of edits.sort((a, b) => b.start - a.start)) {
        line = line.slice(0, e.start) + e.text + line.slice(e.end);
      }
      lines[i] = line;
      fileChanged = true;
    }
  });

  if (fileChanged) {
    writeFileSync(file, lines.join("\n"));
    changedFiles.add(rel);
  }
}

// ── report ──────────────────────────────────────────────────────────────
if (JSON_OUT) {
  console.log(JSON.stringify(findings, null, 2));
} else {
  const groups = new Map();
  for (const f of findings) {
    const key = `${f.from}  ->  ${f.to}${f.collapse ? "   [collapse]" : ""}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(`${f.file}:${f.line}`);
  }
  const fileCount = new Set(findings.map((f) => f.file)).size;
  console.log(`Tailwind entry: ${relative(root, cssPath)}  ·  rem: ${REM}px  ·  scanned ${files.length} files`);
  if (!findings.length) {
    console.log("No non-canonical classes found.");
  } else {
    for (const [key, locs] of [...groups].sort((a, b) => b[1].length - a[1].length)) {
      const where = locs.slice(0, 3).join(", ") + (locs.length > 3 ? `, +${locs.length - 3} more` : "");
      console.log(`${String(locs.length).padStart(4)}  ${key}    (${where})`);
    }
    console.log(
      WRITE
        ? `\nRewrote ${findings.length} classes in ${changedFiles.size} files.`
        : `\n${findings.length} classes in ${fileCount} files can be written in canonical form. Re-run with --write to apply.`,
    );
  }
}
process.exit(!WRITE && findings.length ? 1 : 0);
