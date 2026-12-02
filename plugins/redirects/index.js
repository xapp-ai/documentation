const fs = require("fs");
const path = require("path");

// Redirects for pages that were removed, so an old link or bookmark lands on the page that
// replaced it instead of a 404. The list is the `redirects` option in docusaurus.config.js.
// The site is static (GitHub Pages), so each one is a small HTML page at the old URL that sends
// the browser on. The build fails on a redirect whose target is not a page, whose target heading
// does not exist, or whose source is still a page. Paths are written as given: the site is served
// from the root (baseUrl "/").

const escapeHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const bare = (p) => (String(p).split("#")[0].replace(/\/+$/, "") || "/");

function redirectHtml(to) {
  const href = escapeHtml(to);
  const canonical = escapeHtml(String(to).split("#")[0]);
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${href}">
    <meta name="robots" content="noindex">
    <link rel="canonical" href="${canonical}">
    <script>location.replace(${JSON.stringify(String(to)).replace(/</g, "\\u003c")});</script>
    <title>This page has moved</title>
  </head>
  <body>
    <p>This page has moved to <a href="${href}">${href}</a>.</p>
  </body>
</html>
`;
}

/** What is wrong with the list, one line each; empty when every redirect is good. */
function checkRedirects(redirects, routesPaths) {
  const pages = new Set(routesPaths.map(bare));
  const seen = new Set();
  const problems = [];
  for (const { from, to } of redirects) {
    const label = `redirect ${from} -> ${to}`;
    if (!String(from).startsWith("/") || !String(to).startsWith("/")) problems.push(`${label}: both must start with /`);
    else if (seen.has(bare(from))) problems.push(`${label}: the source is listed twice`);
    else if (pages.has(bare(from))) problems.push(`${label}: the source is still a page`);
    else if (!pages.has(bare(to))) problems.push(`${label}: the target is not a page`);
    seen.add(bare(from));
  }
  return problems;
}

module.exports = function redirects(_context, options = {}) {
  const list = options.redirects || [];
  return {
    name: "redirects",
    async postBuild({ outDir, routesPaths }) {
      const problems = checkRedirects(list, routesPaths);
      if (problems.length) throw new Error(problems.join("\n"));
      // Every target is a page; now the headings, which are only in the built HTML.
      for (const { from, to } of list) {
        const hash = String(to).split("#")[1];
        if (!hash) continue;
        const page = fs.readFileSync(path.join(outDir, bare(to), "index.html"), "utf8");
        if (!page.includes(`id="${hash}"`)) problems.push(`redirect ${from} -> ${to}: no heading #${hash} on the target`);
      }
      if (problems.length) throw new Error(problems.join("\n"));
      for (const { from, to } of list) {
        const dir = path.join(outDir, bare(from));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), redirectHtml(to));
      }
    },
  };
};
module.exports.redirectHtml = redirectHtml;
module.exports.checkRedirects = checkRedirects;
