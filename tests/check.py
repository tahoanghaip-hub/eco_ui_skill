"""Run with Python, PyYAML, Pillow, Playwright and local Chrome."""
import json
import re
import shutil
import tempfile
from pathlib import Path
import yaml
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    skill = Path(tmp) / "echo-ui"
    shutil.copytree(root / ".agents/skills/echo-ui", skill)
    for file in skill.rglob("*.md"):
        for link in re.findall(r'\]\(([^)]+)\)', file.read_text(encoding="utf8")):
            dest = (file.parent / link).resolve()
            assert dest.is_relative_to(skill) and dest.is_file()
    info = yaml.safe_load((skill / "SKILL.md").read_text(encoding="utf8").split("---", 2)[1])
    assert info["name"] == skill.name and info["metadata"]["version"] == "2.0.0"
    assert all(f.suffix in {".md", ".json", ".yaml"} for f in skill.rglob("*") if f.is_file())
    config = yaml.safe_load((skill / "agents/openai.yaml").read_text())
    assert config["policy"]["allow_implicit_invocation"] is False
    for name in ("motion", "design"):
        data = json.loads((skill / f"assets/{name}-tokens.json").read_text())
        if name == "motion":
            assert data["reduced"]["duration"] == 0
            for level in ("minimal", "balanced", "expressive"):
                assert all(data[key]["duration"] > 0 for key in data[level])
print("Portable links, policy and tokens OK")

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    for app in ("reader", "studio", "notes"):
        uri = (root / f"examples/{app}.html").as_uri()
        for width in (1366, 390, 320):
            touch = width < 800
            page = browser.new_page(viewport={"width":width,"height":850},
                                    has_touch=touch, is_mobile=touch, offline=True)
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(uri)
            buttons = page.locator("#choices button")
            assert buttons.count() == 3
            def fits():
                assert page.evaluate("""() => document.documentElement.scrollWidth <= innerWidth &&
                  [...document.querySelectorAll('button,h1,h2,a')].every(el =>
                  el.scrollWidth <= el.clientWidth+1 && el.scrollHeight <= el.clientHeight+1)"""), (app,width)
            fits()
            if touch:
                buttons.last.tap()
                assert not page.locator(".over").count()
            else:
                for _ in range(12):
                    page.keyboard.press("Tab")
                    if buttons.first.evaluate("el => el.matches(':focus-visible')"):
                        break
                else:
                    raise AssertionError("Tab did not reach first control")
                buttons.last.hover()
                assert buttons.first.evaluate("el => el.matches(':focus-visible')")
                assert buttons.last.evaluate("el => el.matches('.over')")
                assert buttons.first.get_attribute("aria-pressed") == "true"
                if app == "reader":
                    page.wait_for_timeout(200)
                    buttons.first.hover()
                    assert page.evaluate("document.querySelector('#choices button:last-child span').getAnimations().length") == 1
                    buttons.last.hover()
                    assert page.evaluate("document.querySelector('#choices button:last-child span').getAnimations().length") == 0
                page.keyboard.press("Tab")
                page.keyboard.press("Enter")
                assert buttons.nth(1).get_attribute("aria-pressed") == "true"
                page.keyboard.press("Tab")
                page.keyboard.press("Space")
            assert buttons.last.get_attribute("aria-pressed") == "true"
            if app == "studio":
                page.locator("#make").click()
                assert "Tử đinh hương" in page.locator("#meta").inner_text()
            if app == "notes":
                page.locator("textarea").fill("Nguyễn Thị Thuỷ — Những miền ký ức")
            result = page.evaluate("""async () => {
              const b = document.querySelectorAll('#choices button')
              let prev = performance.now(), gaps = [], max = 0
              for(let i=0;i<24;i++) {
                b[i%3].click()
                document.querySelector('#make')?.click()
                await new Promise(requestAnimationFrame)
                const now = performance.now()
                gaps.push(now-prev)
                prev = now
                max = Math.max(max,document.querySelector('.art')?.getAnimations().length || 0)
              }
              return [max,Math.round(Math.max(...gaps))]
            }""")
            assert result[0] <= 1
            assert buttons.last.get_attribute("aria-pressed") == "true"
            if app == "notes":
                assert "Thuỷ" in page.locator("textarea").input_value()
            page.emulate_media(reduced_motion="reduce")
            buttons.first.click()
            if app == "studio":
                page.locator("#make").click()
            assert page.evaluate("document.getAnimations().length") == 0
            page.evaluate("document.documentElement.style.fontSize='200%'")
            fits()
            assert not errors, errors
            print(app, width, "max frame gap ms", result[1])
            page.close()
    from playground import run
    run(browser, root)
    browser.close()
