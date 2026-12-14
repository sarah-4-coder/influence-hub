// Runs on `npm install` (the "prepare" script): points git at the committed .githooks folder, so the
// secret check runs before every commit. Does nothing outside a git checkout (for example on Vercel).
const { execSync } = require("node:child_process");

try {
  execSync("git rev-parse --is-inside-work-tree", { stdio: "ignore" });
  execSync("git config core.hooksPath .githooks", { stdio: "ignore" });
} catch {
  // Not a git checkout, or git isn't installed: nothing to set up.
}
