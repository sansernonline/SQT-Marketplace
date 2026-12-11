// ── package_check: a package name must exist on its registry before it is installed (D157, 2026-12-11) ──
// Spracklen et al. 2024 (arXiv 2406.10279): code models name packages that do not exist (at least 5.2% for commercial
// models), and attackers register those names (slopsquatting). Only a 404 blocks: offline, a timeout, a private or
// custom registry (flag, .npmrc, pip config, env, pyproject index), a workspace package, a file, a URL or a git source → no check.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { homedir } from "node:os";

// The install command must start a shell command (line start or after ; & | ( ), so "npm install x" inside a commit
// message, an echo or a quoted string does not count · heredoc bodies are dropped first (a README written by cat <<EOF)
// "then/do/time npm i x" is left out on purpose: the same words open plain sentences, and a wrong block costs more than a miss
const START = String.raw`(?:^|[;&|(\n])\s*(?:sudo(?:\s+-\S+)*\s+)?(?:(?:ba|z)?sh\s+-c\s+['"])?(?:[A-Za-z_]\w*=\S*\s+)*`;
const NPM = new RegExp(`${START}(?:npm\\s+(?:install|i|add)|pnpm\\s+(?:add|install|i)|yarn\\s+add|bun\\s+(?:add|install|i))\\b([^;&|\\n]*)`, "g");
const PYPI = new RegExp(`${START}(?:(?:pip3?|python[\\d.]*\\s+-m\\s+pip|uv\\s+pip)\\s+install|(?:uv|poetry)\\s+add)\\b([^;&|\\n]*)`, "g");
const OWN_SOURCE = /\s(?:-r|-e|-c|-i|-f|--requirement|--editable|--constraint|--index-url|--extra-index-url|--find-links|--registry|--index|--default-index|--source)\b/;
// Flags whose next word is a value, not a package (reviewer 2026-12-11: `--target vendor` read as a package)
const VALUE_FLAGS = new Set(["-t", "--target", "--platform", "--python-version", "--implementation", "--abi", "--prefix", "--root", "--src",
  "--upgrade-strategy", "--progress-bar", "--log", "--cache-dir", "--trusted-host", "--proxy", "--timeout", "--retries", "--exists-action",
  "--global-option", "-C", "--config-settings", "--report", "--filter", "-F", "-w", "--workspace", "--tag", "--save-prefix", "--cache",
  "--group", "-G", "--optional", "--extra", "--python", "-p", "--package", "--directory", "--project", "--cwd", "--only-binary", "--no-binary"]);
const NPM_NAME = /^(@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/i;
const PYPI_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
export const SKIP_PKG = /#\s*pkg-checked\b/;

const noHeredoc = (c) => c.replace(/<<-?\s*['"]?(\w+)['"]?[^\n]*\n[\s\S]*?\n\s*\1\s*(?:\n|$)/g, "\n");

// [{ eco, name }] of the names a command installs (at most 8)
export function installNames(cmd) {
  const c = noHeredoc(String(cmd ?? ""));
  if (SKIP_PKG.test(c)) return [];
  const out = [];
  for (const [eco, re] of [["npm", NPM], ["pypi", PYPI]]) {
    for (const m of c.matchAll(re)) {
      if (OWN_SOURCE.test(` ${m[1]}`)) continue;
      const toks = m[1].trim().split(/\s+/);
      for (let k = 0; k < toks.length; k++) {
        const tok = toks[k].replace(/^['"(]+|['").,\]]+$/g, "");
        if (VALUE_FLAGS.has(tok)) { k++; continue; }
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

const read = (f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } };
// Does this folder (or a parent) send installs to its own registry, or is it a workspace? → those names are not checked
export function ownRegistry(cwd, env = process.env, home = homedir()) {
  const r = { npm: !!(env.NPM_CONFIG_REGISTRY || env.npm_config_registry) || /registry\s*=/.test(read(join(home, ".npmrc"))), pypi: false, workspace: false };
  r.pypi = ["PIP_INDEX_URL", "PIP_EXTRA_INDEX_URL", "UV_INDEX_URL", "UV_DEFAULT_INDEX", "UV_INDEX"].some((k) => env[k])
    || [join(home, ".config", "pip", "pip.conf"), join(home, ".pip", "pip.conf"), join(env.APPDATA ?? join(home, "AppData", "Roaming"), "pip", "pip.ini")]
      .some((f) => /index-url/.test(read(f)));
  for (let d = cwd, n = 0; d && n < 8; d = dirname(d), n++) {
    if (/registry\s*=/.test(read(join(d, ".npmrc")))) r.npm = true;
    if (existsSync(join(d, "pnpm-workspace.yaml")) || /"workspaces"\s*:/.test(read(join(d, "package.json")))) r.workspace = true;
    if (/\[\[?tool\.(?:uv\.index|poetry\.source)\]?\]|index-url/.test(read(join(d, "pyproject.toml")) + read(join(d, "pip.conf")))) r.pypi = true;
    if (dirname(d) === d) break;
  }
  return r;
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

export function packageGate(cmd, status = registryStatus, own = { npm: false, pypi: false, workspace: false }) {
  const pkgs = installNames(cmd).filter((p) => p.eco === "npm" ? !own.npm && !(own.workspace && p.name.startsWith("@")) : !own.pypi);
  if (!pkgs.length) return "";
  const codes = status(pkgs);
  const missing = pkgs.filter((_, k) => codes[k] === 404);
  if (!missing.length) return "";
  const list = missing.map((p) => `\`${p.name}\` (${p.eco === "npm" ? "npm" : "PyPI"})`).join(" · ");
  return `Package check (SuperUser): ${list} is not on the public registry (404) — the name may be made up, and made-up names get registered by attackers (slopsquatting) · find the real name in the library's docs or by searching the registry, then install that · a private package or another registry → add \`-i\`/\`--registry\` with its address, or end the command with \`# pkg-checked\` after you checked the name yourself`;
}
