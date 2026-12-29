# I-24 MOTION Open Data Hub

[Open the catalog](https://i24-motion.github.io/datahub/)

The site runs as static HTML, CSS, and JavaScript. GitHub Pages serves the root of `main`. Open `index.html` locally or serve this directory with `python -m http.server 3000`.

## Updating datasets

Edit the `datasets` array in [catalog.js](catalog.js). Each entry includes the paper publication year, title, description, use cases, citation, I-24 MOTION repository name, and access instructions. Supply a `data` URL and `action` label for entries accessed outside the project data portal. Store each preview as `assets/<image>.webp`. Filters and the dataset count update automatically.

The catalog links to data maintained by the project. Access and citation terms are set by the respective sources.

## Sources and credits

- The INCEPTION preview comes from the roadway coordinate example in the [v1.x data documentation](https://github.com/I24-MOTION/I24M_documentation). See the [I-24 MOTION system paper](https://doi.org/10.1016/j.trc.2023.104311).
- The I24-3D image is a camera view from the [I24-3D montage](https://github.com/I24-MOTION/I24-3D-dataset/blob/main/readme_im/tile.png).
- The I24-V preview comes from the [I24-V detection example](https://github.com/I24-MOTION/i24-video-dataset-utils/blob/main/readme_im/detections_and_gps.png). [MIT license](assets/video-license.txt).
- Both time-space charts use the [lane 1 sample](https://github.com/I24-MOTION/wave-analysis/tree/main/demo_data) from [wave-analysis](https://github.com/I24-MOTION/wave-analysis). Color represents speed along each virtual trajectory. See [VT-tools](https://github.com/I24-MOTION/VT_tools) and the [wave-analysis license](assets/wave-license.txt).
- [Inter](https://rsms.me/inter/) is bundled under the [SIL Open Font License](assets/inter-license.txt).
