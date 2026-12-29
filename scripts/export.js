// Generate a shareable HTML copy without changing the editable site.
const fs = require("node:fs");
const path = require("node:path");
const datasets = require("../datasets.js");
const checkDatasets = require("./check-datasets.js");

const errors = checkDatasets(datasets);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
function embed(file, mime) {
  const bytes = fs.readFileSync(path.join(root, "assets", file));
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

const records = datasets.map(item => {
  if (!item.image) return item;
  const extension = path.extname(item.image).slice(1).toLowerCase();
  return { ...item, image: embed(item.image, "image/" + (extension === "jpg" ? "jpeg" : extension)) };
});
const data = JSON.stringify(records).replaceAll("<", "\\u003c");
const styles = read("styles.css").replaceAll("assets/inter.woff2", embed("inter.woff2", "font/woff2"));
const credits = read("README.md").split("## Sources and credits")[1];
const licenses = fs.readdirSync(path.join(root, "assets"))
  .filter(name => name.endsWith("-license.txt")).map(name => read("assets/" + name));
const html = read("index.html")
  .replace(/ *<link rel="preload" href="assets\/inter.woff2".*\n/, "")
  .replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${styles}\n</style>`)
  .replace('<script defer src="datasets.js"></script>', "")
  .replace('<script defer src="catalog.js"></script>', "")
  .replace("</body>", () => `<script>\nconst datasets = ${data};\n${read("catalog.js")}\n</script>\n</body>`);
const output = path.join(root, "datahub.html");
fs.writeFileSync(output, html + "\n<!--\n" + [credits, ...licenses].join("\n") + "\n-->\n");
console.log("Saved", output);
