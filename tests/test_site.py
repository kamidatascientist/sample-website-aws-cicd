from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "website"


def test_required_files_exist():
      for name in ("index.html", "styles.css", "script.js", "error.html"):
                assert (SITE / name).is_file(), f"missing website/{name}"


def test_index_references_assets():
      html = (SITE / "index.html").read_text(encoding="utf-8")
      assert "styles.css" in html
      assert "script.js" in html
      assert "ShopNova" in html


def test_storefront_features_present():
      html = (SITE / "index.html").read_text(encoding="utf-8")
      js = (SITE / "script.js").read_text(encoding="utf-8")
      assert "productGrid" in html
      assert "Add to cart" in js
      assert "PRODUCTS" in js


def test_workflow_deploys_only_from_main():
      workflow = (ROOT / ".github/workflows/ci-cd.yml").read_text(encoding="utf-8")
      assert "eu-north-1" in workflow
      assert "refs/heads/main" in workflow
      assert "secrets.AWS_ACCESS_KEY_ID" in workflow
  
