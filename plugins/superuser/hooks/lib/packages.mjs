// ── package_check: a package name must exist on its registry before it is installed (D157, 2026-12-11) ──
// Spracklen et al. 2024 (arXiv 2406.10279): code models name packages that do not exist (at least 5.2% for commercial
// models), and attackers register those names (slopsquatting). Only a 404 blocks: offline, a timeout, a private or
// custom registry, a file, a URL or a git source → no check.
import { spawnSync } from "node:child_process";

const NPM = /\b(?:npm\s+(?:install|i|add)|pnpm\s+(?:add|install|i)|yarn\s+add|bun\s+(?:add|install|i))\b([^;&|\n]*)/g;
const PYPI = /\b(?:(?:pip3?|python[\d.]*\s+-m\s+pip|uv\s+pip)\s+install|(?:uv|poetry)\s+add)\b([^;&|\n]*)/g;
const OWN_SOURCE = /\s(?:-r|-e|-c|-i|-f|--requirement|--editable|--constraint|--index-url|--extra-index-url|--find-links|--registry)\b/;
const NPM_NAME = /^(@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/i;
const PYPI_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
export const SKIP_PKG = /#\s*pkg-checked\b/;

// [{ eco, name }] of the names a command installs (at most 8)
export function installNames(cmd) {
  const c = String(cmd ?? "");
  if (SKIP_PKG.test(c)) return [];
  const out = [];
  for (const [eco, re] of [["npm", NPM], ["pypi", PYPI]]) {
    for (const m of c.matchAll(re)) {
      if (OWN_SOURCE.test(` ${m[1]}`)) continue;
      for (const raw of m[1].trim().split(/\s+/)) {
        const tok = raw.replace(/^['"]|['"]$/g, "");
        if (!tok || tok.startsWith("-") || /[:\\$*{}]|^\.|\.(?:whl|tgz|zip|gz)$/i.test(tok)) continue;
        if (eco === "npm") {
          if (tok.includes("/") && !tok.startsWith("@")) continue;            // user/repo = GitHub source
          const name = tok.match(/^(@[^/@]+\/[^@]+|[^@]+)/)?.[1];
          if (name && NPM_NAME.test(name)) out.push({ eco, name });
        } else {
          const name = tok.match(/^[A-Za-z0-9][A-Za-z0-9._-]*/)?.[0];
          if (name && !tok.includes("/") && PYPI_NAME.test(name)) out.push({ eco, name });
        }
      }
    }
  }
  return out.slice(0, 8);
}

const urlOf = ({ eco, name }) => eco === "npm" ? `https://registry.npmjs.org/${encodeURIComponent(name).replace(/^%40/, "@")}` : `https://pypi.org/pypi/${name}/json`;

// HTTP status per name in one child process (the hook itself is synchronous) · 0 = no answer
export function registryStatus(pkgs) {
  const js = `const r=await Promise.all(${JSON.stringify(pkgs.map(urlOf))}.map(u=>fetch(u,{method:"HEAD",signal:AbortSignal.timeout(3000)}).then(x=>x.status,()=>0)));console.log(JSON.stringify(r))`;
  try {
    const p = spawnSync(process.execPath, ["--input-type=module", "-e", js], { encoding: "utf8", timeout: 5000, windowsHide: true });
    const r = JSON.parse(p.stdout || "[]");
    return Array.isArray(r) ? r : [];
  } catch { return []; }
}

export function packageGate(cmd, status = registryStatus) {
  const pkgs = installNames(cmd);
  if (!pkgs.length) return "";
  const codes = status(pkgs);
  const missing = pkgs.filter((_, k) => codes[k] === 404);
  if (!missing.length) return "";
  const list = missing.map((p) => `\`${p.name}\` (${p.eco === "npm" ? "npm" : "PyPI"})`).join(" · ");
  return `Package check (SuperUser): ${list} is not on the public registry (404) — the name may be made up, and made-up names get registered by attackers (slopsquatting) · find the real name in the library's docs or by searching the registry, then install that · a private package or another registry → add \`-i\`/\`--registry\` with its address, or end the command with \`# pkg-checked\` after you checked the name yourself`;
}
