import json
from pathlib import Path


SITE_DIR = Path(__file__).parents[1] / "docs"


def test_static_page_has_fixed_date_and_no_countdown_controls():
    page = (SITE_DIR / "index.html").read_text()

    assert "Los fuimo…" in page
    assert "🌴 ✈️ 🌊" in page
    assert ">Faltan:</p>" in page
    assert 'lang="es"' in page
    assert "4 de marzo de 2027 · 09:27 · Hora de Río de Janeiro" in page
    assert "DÍAS" in page
    assert "MILESTONE" not in page
    assert "image-status" not in page
    assert "<footer" not in page


def test_image_manifest_points_to_files_in_the_site():
    image_paths = json.loads((SITE_DIR / "images.json").read_text())

    assert image_paths
    assert all((SITE_DIR / image_path).is_file() for image_path in image_paths)
