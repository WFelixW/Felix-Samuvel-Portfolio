# Felix Samuvel — Engineering Portfolio

A static HTML/CSS/JavaScript portfolio with a warm retro engineering-journal look.

## Files

- `index.html` — homepage and interactive circular project gallery
- `style.css` — global styling
- `script.js` — gallery hover, preview and navigation behaviour
- `projects.js` — all project text and media filenames in one place
- `project.html` — reusable project detail page
- `project.css` — detail page styling
- `project.js` — loads the selected project's case study

## Add your images and media

Place your files in these folders. The filenames below are the expected names:

### `assets/images/`
- `hero-workbench.jpg` — portrait or workbench photo in the hero
- `about-hardware.jpg` — PCB / soldering / hardware close-up
- `01-multi-ecu.jpg` — Multi-ECU thumbnail
- `02-terraflow.jpg` — TerraFlow thumbnail
- `03-animatronic.jpg` — Animatronic robot thumbnail
- `04-buck-converter.jpg` — Buck converter thumbnail

### `assets/media/`
- `01-multi-ecu-demo.mp4` or `.gif`
- `02-terraflow-demo.mp4` or `.gif`
- `03-animatronic-demo.mp4` or `.gif`
- `04-buck-converter-demo.mp4` or `.gif`

Use short, compressed MP4 clips (H.264) for best performance. Keep clips muted; the gallery uses autoplay previews. If a video is not supplied, the still thumbnail is used. The gallery's `projects.js` file contains both `video` and `gif` fields for each project.

## Add / replace a project image

1. Export a clear landscape image, ideally 1200 × 800 pixels.
2. Name it exactly as shown above.
3. Copy it into `assets/images/`.
4. Refresh the site.

The gallery crops thumbnails to circles with `object-fit: cover`. Use images where the important hardware is near the centre.

## Edit project details

Open `projects.js`. Each project contains:
- `title`, `category`, `description`, `tags`
- `image`, `video`, `gif`
- `detail.overview`, `objective`, `work`, `hardware`, `software`, `results`, `media`
- `github`

Edit the wording and filenames there. Do not edit the project content in `script.js`.

## Contact and resume

In `index.html`, replace:
- `YOUR_EMAIL@example.com`
- `https://www.linkedin.com/in/YOUR-LINKEDIN/`

Add your resume at `assets/Felix-Resume.pdf` or change the resume link.

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension. For GitHub Pages, push the complete folder structure to the repository's publishing branch.

## Important accuracy note

Review all project descriptions, component lists, test results and claims before publishing. Add actual measured converter efficiency values and test conditions only after verifying them. Replace generic GitHub links with the exact repository for each project when available.


## Your project media

The supplied portrait, project covers, project galleries and MP4 demonstrations are included under `assets/images/` and `assets/media/`. Project galleries are configured in `projects.js`. Click a gallery image to open the full-screen viewer; use the arrow buttons or keyboard arrows to browse. Videos have native playback controls.
