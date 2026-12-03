# Milestone Countdown

A static countdown to March 4, 2027 at 09:27 in the `America/Sao_Paulo` time zone. Background images are chosen randomly for each visitor and rotate every 3 seconds. The site is in `docs/` so it can later be published with GitHub Pages.

## Run locally

```bash
python3 -m http.server 8000 --directory docs --bind 127.0.0.1
```

Open [http://localhost:8000](http://localhost:8000). If running the server over SSH, create a tunnel from your computer with `ssh -L 8000:localhost:8000 user@<server-ip>`, then open the same local URL.

## Choose background images

Put image files in `docs/images/`, then list their relative paths in `docs/images.json`, for example:

```json
[
  "images/landscape.svg",
  "images/your-photo.jpg"
]
```

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`, and `.svg`. The included `landscape.svg` is a sample background. Once you choose photos, add them to the folder and manifest. GitHub Pages setup can follow after the local version looks right.

## Tests

```bash
venv/bin/python -m pytest
```