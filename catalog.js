const org = "https://github.com/I24-MOTION/";
const portal = "https://i24motion.org/data";
const datasets = [
  {
    name: "I-24 MOTION INCEPTION", year: 2023, image: "inception",
    description: "Anonymized vehicle trajectories across 4.2 miles of Interstate 24.",
    uses: ["Traffic flow", "Lane changes"],
    paper: "I-24 MOTION: An instrument for freeway traffic science",
    publication: "Gloudemans et al. · Transportation Research Part C",
    url: "https://doi.org/10.1016/j.trc.2023.104311",
    docs: "I24M_documentation",
    access: "Sign in to the I-24 MOTION data portal and look for INCEPTION v1.0. The JSON files include vehicle position over time, dimensions and class.",
  },
  {
    name: "Virtual Trajectories", year: 2024, image: "trajectories",
    description: "Simulated vehicle paths through speed fields derived from INCEPTION data.",
    uses: ["Travel time", "Speed variability"],
    paper: "Virtual trajectories for I-24 MOTION: data and tools",
    publication: "Ji et al. · IEEE FISTS",
    url: "https://arxiv.org/abs/2311.10888",
    docs: "VT_tools",
    access: "Explore the lane 1 sample from November 22, 2022. Each row gives time, position, speed and a virtual vehicle ID. Use VT-tools to generate more trajectories from INCEPTION data.",
    data: org + "wave-analysis/blob/main/demo_data/vt_lane_1.csv",
    action: "View sample CSV",
  },
  {
    name: "I24-3D", year: 2023, image: "3d",
    description: "Multi-camera video with hand-labeled 3D bounding boxes for 720 vehicles.",
    uses: ["3D detection", "Vehicle tracking"],
    paper: "The Interstate-24 3D Dataset: a new benchmark for 3D multi-camera vehicle tracking",
    publication: "Gloudemans et al. · BMVC",
    url: "https://arxiv.org/abs/2308.14833",
    docs: "I24-3D-dataset",
    access: "Look for I24-3D in the I-24 MOTION data portal. The benchmark covers three scenes with overlapping views from 16 or 17 cameras. See the documentation for annotation formats and evaluation tools.",
  },
  {
    name: "I24-V", year: 2024, image: "video",
    description: "Synchronized HD video from 234 cameras with GPS data for 270 vehicle passes.",
    uses: ["Vehicle tracking", "Computer vision"],
    paper: "So you think you can track?",
    publication: "Gloudemans et al. · IEEE/CVF WACV",
    url: "https://doi.org/10.1109/WACV57701.2024.00447",
    docs: "i24-video-dataset-utils",
    access: "Look for I24-V in the I-24 MOTION data portal. The dataset includes vehicle detections and corrected GPS tracks for evaluating tracking across overlapping camera views.",
  },
  {
    name: "Stop-and-Go Wave Clusters", year: 2026, image: "waves",
    description: "Wave fronts and tails identified in four lanes of I-24 traffic on November 22, 2022.",
    uses: ["Traffic flow", "Congestion waves"],
    paper: "Scalable analysis of stop-and-go waves: Representation, measurements and insights",
    publication: "Ji et al. · Transportation Research Part C",
    url: "https://doi.org/10.1016/j.trc.2025.105385",
    docs: "wave-analysis",
    access: "Open a lane folder to explore CSV files of wave fronts, tails and matched pairs. The accompanying figures show how waves move through traffic.",
    data: org + "wave-analysis/tree/main/results/wave_cluster/2022-11-22",
    action: "Browse files",
  },
];

const find = selector => document.querySelector(selector);
const search = find('input[type="search"]');
const year = find("#year");
const use = find("#use");
const results = find("#results");
const dialog = find("dialog");
const views = document.querySelectorAll(".views button");

function icon(id) {
  return `<svg aria-hidden="true" class="${id === "external" ? "small" : ""}"><use href="#${id}"/></svg>`;
}

function link(url, text, style = "") {
  return `<a href="${url}" target="_blank" rel="noopener" class="${style}">${text} ${icon("external")}</a>`;
}

function tags(item) {
  return `<span class="eyebrow">Use cases</span>
    <div class="tags">${item.uses.map(tag => `<span>${tag}</span>`).join("")}</div>`;
}

function showDetails(item) {
  find("#details").innerHTML = `
    <span class="eyebrow">${item.year} · I-24 MOTION</span>
    <h2 id="detail-title">${item.name}</h2>
    <p>${item.description}</p>
    ${tags(item)}
    <span class="eyebrow">Research paper</span>
    ${link(item.url, item.paper)}
    <p>${item.publication} · ${item.year}</p>
    <span class="eyebrow">Data access</span>
    <p>${item.access}</p>
    <div class="actions">
      ${link(org + item.docs, "Documentation")}
      ${link(item.data || portal, item.action || "Data portal", "primary")}
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
}

function card(item) {
  const article = document.createElement("article");
  article.innerHTML = `
    <div class="cover">
      <img src="assets/${item.image}.webp" alt="">
      <span class="badge" title="Publication year">${icon("calendar")}${item.year}</span>
    </div>
    <div class="info">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      ${tags(item)}
    </div>
    <div class="actions">
      ${link(item.url, icon("paper") + "Paper", "paper")}
      <button class="primary" type="button" aria-haspopup="dialog">View dataset ${icon("arrow")}</button>
    </div>`;
  article.querySelector("a").setAttribute("aria-label", "Paper for " + item.name);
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
