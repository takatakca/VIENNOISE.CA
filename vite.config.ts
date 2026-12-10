// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Bind the revision to the artifact at build time, including Coolify builds without .git.
function buildCommit(): string | null {
  // Prefer the checked-out revision over inherited environment variables.
  if (existsSync(".git")) {
    try {
      const head = execFileSync("git", ["rev-parse", "--verify", "HEAD"], {
        encoding: "utf8",
      }).trim();
      return /^[a-f0-9]{40}$/.test(head) ? head : null;
    } catch {
      return null;
    }
  }
  const revision = (process.env["SOURCE_COMMIT"] || process.env["GITHUB_SHA"])?.trim();
  return revision && /^[a-f0-9]{40}$/i.test(revision) ? revision.toLowerCase() : null;
}

export default defineConfig({
  vite: { define: { __VIENNOISE_BUILD_COMMIT__: JSON.stringify(buildCommit()) } },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
