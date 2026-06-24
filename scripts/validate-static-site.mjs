import { readFileSync } from "node:fs";

const requiredFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "README.md",
  "SECURITY.md",
  "CONTRIBUTING.md",
  ".gitignore",
  "LICENSE",
  "docs/security-headers.md",
  ".github/PULL_REQUEST_TEMPLATE.md",
  ".github/ISSUE_TEMPLATE/task.yml",
  ".github/ISSUE_TEMPLATE/infosec-review.yml",
];

const failures = [];

for (const file of requiredFiles) {
  try {
    readFileSync(file, "utf8");
  } catch {
    failures.push(`Missing required file: ${file}`);
  }
}

const html = readFileSync("index.html", "utf8");

if (/<style[\s>]/i.test(html)) {
  failures.push("index.html must not contain inline <style> blocks.");
}

if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) {
  failures.push("index.html must not contain inline <script> blocks.");
}

if (!html.includes('href="styles.css"')) {
  failures.push("index.html must load styles.css.");
}

if (!html.includes('src="app.js"')) {
  failures.push("index.html must load app.js.");
}

const combined = requiredFiles
  .filter((file) => !file.includes("ISSUE_TEMPLATE"))
  .map((file) => {
    try {
      return readFileSync(file, "utf8");
    } catch {
      return "";
    }
  })
  .join("\n");

const secretPatterns = [
  /ghp_[A-Za-z0-9_]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /sk-[A-Za-z0-9]{20,}/,
  /-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/,
  /AKIA[0-9A-Z]{16}/,
];

for (const pattern of secretPatterns) {
  if (pattern.test(combined)) {
    failures.push(`Potential secret-like value matched: ${pattern}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Static site validation passed.");
