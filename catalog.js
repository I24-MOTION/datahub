const portal = "https://i24motion.org/data";

const find = selector => document.querySelector(selector);
const search = find('input[type="search"]');
const year = find("#year");
const use = find("#use");
const results = find("#results");
const dialog = find("dialog");
const views = document.querySelectorAll(".views button");

function escapeText(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function icon(id) {
  return `<svg aria-hidden="true" class="${id === "external" ? "small" : ""}"><use href="#${id}"/></svg>`;
}

function link(url, text, style = "", prefix = "") {
  if (!/^https?:\/\//i.test(url)) return "";
  return `<a href="${escapeText(url)}" target="_blank" rel="noopener" class="${style}">${prefix}${escapeText(text)} ${icon("external")}</a>`;
}

function tags(item) {
  return `<span class="eyebrow">Use cases</span>
    <div class="tags">${item.uses.map(tag => `<span>${escapeText(tag)}</span>`).join("")}</div>`;
}

function showDetails(item) {
  find("#details").innerHTML = `
    <span class="eyebrow">${escapeText(item.year)} · I-24 MOTION</span>
    <h2 id="detail-title">${escapeText(item.name)}</h2>
    <p>${escapeText(item.description)}</p>
    ${tags(item)}
    <span class="eyebrow">Research paper</span>
    ${link(item.url, item.paper)}
    <p>${escapeText(item.publication)} · ${escapeText(item.year)}</p>
    <span class="eyebrow">Data access</span>
    <p>${escapeText(item.access)}</p>
    <div class="actions">
      ${link(item.docs, "Documentation")}
      ${link(item.data || portal, item.action || "Data portal", "primary")}
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
}

function card(item) {
  const article = document.createElement("article");
  article.innerHTML = `
    <div class="cover">
      <span class="badge" title="Publication year">${icon("calendar")}${escapeText(item.year)}</span>
    </div>
    <div class="info">
      <h3>${escapeText(item.name)}</h3>
      <p>${escapeText(item.description)}</p>
      ${tags(item)}
    </div>
    <div class="actions">
      ${link(item.url, "Paper", "paper", icon("paper"))}
      <button class="primary" type="button" aria-haspopup="dialog">View dataset ${icon("arrow")}</button>
    </div>`;
  if (item.image) {
    const image = new Image();
    image.alt = "";
    image.onerror = () => image.remove();
    image.src = item.image.startsWith("data:image/") ? item.image : "assets/" + encodeURIComponent(item.image);
    article.querySelector(".cover").prepend(image);
  }
  article.querySelector("a")?.setAttribute("aria-label", "Paper for " + item.name);
  article.querySelector("button").setAttribute("aria-label", "View dataset " + item.name);
  article.querySelector("button").addEventListener("click", () => showDetails(item));
  return article;
}

const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, "");
function render() {
  const terms = search.value.trim().split(/\s+/).map(normalize);
  const matches = datasets.filter(item => {
    const text = normalize([item.name, item.year, item.description, ...item.uses, item.paper, item.publication].join(" "));
    return (!year.value || year.value === String(item.year)) &&
      (!use.value || item.uses.includes(use.value)) && terms.every(term => text.includes(term));
  });
  results.replaceChildren(...matches.map(card));
  find("#count").textContent = matches.length;
  find("#empty").hidden = matches.length > 0;
}

for (const y of [...new Set(datasets.map(d => d.year))].sort((a,b) => b - a)) year.add(new Option(y, y));
for (const tag of [...new Set(datasets.flatMap(d => d.uses))].sort()) use.add(new Option(tag, tag));
search.addEventListener("input", render);
year.addEventListener("change", render);
use.addEventListener("change", render);
find("#empty button").addEventListener("click", () => {
  search.value = year.value = use.value = "";
  render();
  search.focus();
});
views.forEach((button, index) => button.addEventListener("click", () => {
  results.classList.toggle("list", index === 1);
  views.forEach(view => view.setAttribute("aria-pressed", view === button));
}));
dialog.addEventListener("click", event => {
  if (event.target === dialog && !dialog.matches(":hover")) dialog.close();
});
render();
