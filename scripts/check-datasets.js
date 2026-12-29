const fs = require("node:fs");
const path = require("node:path");
const datasets = require("../datasets.js");

const required = ["name", "description", "paper", "publication", "access"];
const fields = new Set([...required, "year", "uses", "url", "image", "docs", "data", "action"]);
const hasText = value => typeof value === "string" && value.trim().length > 0;

function checkDatasets(records) {
  const errors = [];
  const names = new Set();
  const assets = fs.readdirSync(path.join(__dirname, "../assets"));
  records.forEach((item, index) => {
    const error = message => errors.push(`Entry ${index + 1} (${item?.name || "unnamed"}): ${message}`);
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      error("Expected a dataset object");
      return;
    }
    for (const key of Object.keys(item)) {
      if (!fields.has(key)) error(`Unknown field "${key}"`);
    }
    for (const key of required.concat("action" in item ? ["action"] : [])) {
      if (!hasText(item[key])) error(`Provide text for "${key}"`);
    }
    if (hasText(item.name)) {
      const key = item.name.trim().toLowerCase();
      if (names.has(key)) error("Duplicate dataset name");
      names.add(key);
    }
    if (!Number.isInteger(item.year) || item.year < 1000 || item.year > 9999) {
      error("Use a four-digit number for year");
    }
    if (!Array.isArray(item.uses) || !item.uses.length || !item.uses.every(hasText)) {
      error("List at least one use case in uses");
    } else if (new Set(item.uses).size !== item.uses.length) {
      error("Repeated use case");
    }
    for (const key of ["url", "docs", "data"]) {
      if (key !== "url" && !(key in item)) continue;
      if (!hasText(item[key]) || !/^https?:\/\//i.test(item[key]) || !URL.canParse(item[key])) {
        error(`Provide a full HTTP or HTTPS link for "${key}"`);
      }
    }
    if ("image" in item && (!assets.includes(item.image) || !/\.(webp|png|jpe?g)$/i.test(item.image))) {
      error(`Expected a WebP, PNG or JPEG file in assets/ named "${item.image}"`);
    }
  });
  return errors;
}

if (require.main === module) {
  const errors = checkDatasets(datasets);
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`Checked ${datasets.length} datasets successfully.`);
  }
}

module.exports = checkDatasets;
