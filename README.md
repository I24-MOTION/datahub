# I-24 MOTION Open Data Hub

[Open the Data Hub](https://i24-motion.github.io/datahub/). To preview a local copy, open `index.html` in a browser. No build or installation is required.

GitHub Pages publishes the root of `main`. After pushing changes, check the [deployment status](https://github.com/I24-MOTION/datahub/actions). The Pages settings only need to be configured once.

## Add a dataset

1. Open [datasets.js](datasets.js). Copy the template inside the block comment at the top, from `{` through `},`.
2. Paste it inside `const datasets = [ ... ]` in the order you want it displayed. Keep the trailing comma. Replace the example values and delete any unused optional lines.
3. If you include a preview, put the image in [assets/](assets/) and set `image` to its exact filename, including the extension.
4. Save and refresh `index.html`. Check the new card, paper link and data access instructions. The dataset count, filters, search, grid, list and details update from the same record.

Edit or remove a record in the same file. The Tools section stays independent in `index.html`.

### Record fields

| Field | What to enter |
| --- | --- |
| `name` | A unique dataset name |
| `year` | The paper publication year as a number, such as `2024` |
| `description` | A short plain-text summary for the card |
| `uses` | One or more labels, such as `["Traffic flow", "Lane changes"]`. Reuse existing spelling to share a filter. |
| `paper` | Full paper title |
| `publication` | Authors and venue, such as `Ji et al. · IEEE FISTS` |
| `url` | Full paper or DOI link |
| `access` | Instructions for accessing the dataset |
| `image` | Optional WebP, JPEG or PNG filename. A wide image works best. |
| `docs` | Optional full documentation URL |
| `data` | Optional full dataset URL. Defaults to the [I-24 MOTION portal](https://i24motion.org/data). |
| `action` | Optional button label. Defaults to “Data portal”. |

### Optional checks and standalone export

With Node.js 20 or newer, run these commands in the project folder. No packages are needed.

- `node scripts/check-datasets.js` checks for missing or unknown fields, duplicate names, invalid years, malformed URLs, empty or repeated use cases and missing image files. It does not contact external websites.
- `node scripts/export.js` runs those checks and creates `datahub.html` with the data, styles, images and scripts embedded. Regenerate this copy after changes. Edit the source files to keep your changes.

The catalog links to data maintained by the project. Access and citation terms are set by the respective sources.

## Sources and credits

- The INCEPTION preview comes from the roadway coordinate example in the [v1.x data documentation](https://github.com/I24-MOTION/I24M_documentation). See the [I-24 MOTION system paper](https://doi.org/10.1016/j.trc.2023.104311).
- The I24-3D image is a camera view from the [I24-3D montage](https://github.com/I24-MOTION/I24-3D-dataset/blob/main/readme_im/tile.png).
- The I24-V preview comes from the [I24-V detection example](https://github.com/I24-MOTION/i24-video-dataset-utils/blob/main/readme_im/detections_and_gps.png). [MIT license](assets/video-license.txt).
- The FT-AED preview plots [October 5, 2023 sensor data](https://acoursey3.github.io/ft-aed/day_data/day4.csv) from [Coursey et al.](https://arxiv.org/abs/2406.15283). Time runs left to right, with one row per mile marker. Warm colors show lower average speeds across the four lanes. The dashed line marks the crash report at 8:18 a.m. [BSD 3-Clause license](assets/ft-aed-license.txt).
- The Tools section links to [VT-tools](https://github.com/I24-MOTION/VT_tools) and [Wave Analysis](https://github.com/I24-MOTION/wave-analysis).
- [Inter](https://rsms.me/inter/) is bundled under the [SIL Open Font License](assets/inter-license.txt).
