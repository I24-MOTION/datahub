// Add a dataset by copying the object below into the array, including its final comma.
// The order here is the display order. Use plain text, not HTML.
/*
  {
    name: "Dataset name",
    year: 2026, // Paper publication year
    description: "One sentence about the data.",
    uses: ["Use case 1", "Use case 2"],
    paper: "Full paper title",
    publication: "Authors · Journal or conference",
    url: "https://example.org/paper",
    access: "How to find or request the data.",
    image: "preview.webp", // Optional file in assets/
    docs: "https://example.org/docs", // Optional
    data: "https://example.org/data", // Optional, defaults to the I-24 MOTION portal
    action: "View files", // Optional button label
  },
*/

const datasets = [
  {
    name: "I-24 MOTION INCEPTION",
    year: 2023,
    image: "inception.webp",
    description: "Anonymized vehicle trajectories across 4.2 miles of Interstate 24.",
    uses: ["Speed field", "Traffic waves"],
    paper: "I-24 MOTION: An instrument for freeway traffic science",
    publication: "Gloudemans et al. · Transportation Research Part C",
    url: "https://doi.org/10.1016/j.trc.2023.104311",
    docs: "https://github.com/I24-MOTION/I24M_documentation",
    access: "Sign in to the I-24 MOTION data portal and look for INCEPTION v1.0. The JSON files include vehicle position over time, dimensions and class.",
  },
  {
    name: "I24-3D",
    year: 2023,
    image: "3d.webp",
    description: "Multi-camera video with hand-labeled 3D bounding boxes for 720 vehicles.",
    uses: ["3D detection", "Vehicle tracking"],
    paper: "The Interstate-24 3D Dataset: a new benchmark for 3D multi-camera vehicle tracking",
    publication: "Gloudemans et al. · BMVC",
    url: "https://arxiv.org/abs/2308.14833",
    docs: "https://github.com/I24-MOTION/I24-3D-dataset",
    access: "Look for I24-3D in the I-24 MOTION data portal. The benchmark covers three scenes with overlapping views from 16 or 17 cameras. See the documentation for annotation formats and evaluation tools.",
  },
  {
    name: "I24-V",
    year: 2024,
    image: "video.webp",
    description: "Synchronized HD video from 234 cameras with GPS data for 270 vehicle passes.",
    uses: ["Vehicle tracking", "Computer vision"],
    paper: "So you think you can track?",
    publication: "Gloudemans et al. · IEEE/CVF WACV",
    url: "https://doi.org/10.1109/WACV57701.2024.00447",
    docs: "https://github.com/I24-MOTION/i24-video-dataset-utils",
    access: "Look for I24-V in the I-24 MOTION data portal. The dataset includes vehicle detections and corrected GPS tracks for evaluating tracking across overlapping camera views.",
  },
  {
    name: "FT-AED",
    year: 2024,
    image: "ft-aed.webp",
    description: "Lane-level radar data, crash reports and anomaly labels for 18 miles of I-24.",
    uses: ["Anomaly detection", "Incident detection"],
    paper: "FT-AED: Benchmark Dataset for Early Freeway Traffic Anomalous Event Detection",
    publication: "Coursey et al. · NeurIPS",
    url: "https://arxiv.org/abs/2406.15283",
    access: "Explore the data in the interactive viewer or download nashville_freeway_anomaly.csv from the documentation repository. The file contains 30-second measurements of speed, volume and occupancy across four lanes on weekday mornings in October 2023. The dashed line in the preview marks a crash report.",
    docs: "https://github.com/acoursey3/freeway-anomaly-data",
    data: "https://acoursey3.github.io/ft-aed/",
    action: "Explore data",
  },
];

// Share the same records with the optional Node.js maintenance scripts.
if (typeof module !== "undefined") module.exports = datasets;
