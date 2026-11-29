const fs = require("fs");
const path = require("path");
const { readMarker } = require("./marker");

// Writes /version.json and a <meta name="docs-build"> on every page, so the live site says which
// commit it serves. The acceptance tester compares it with a docs PR's merge.
module.exports = function buildMarker() {
  const marker = readMarker();
  return {
    name: "build-marker",
    injectHtmlTags() {
      return {
        headTags: [{ tagName: "meta", attributes: { name: "docs-build", content: `${marker.commit} ${marker.committedAt || ""}`.trim() } }],
      };
    },
    async postBuild({ outDir }) {
      fs.writeFileSync(path.join(outDir, "version.json"), `${JSON.stringify(marker, null, 2)}\n`);
    },
  };
};
