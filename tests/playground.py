"""Chrome interaction, rendered geometry and quarter-frame evidence for Echo UI."""
import json
import os
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageDraw, ImageChops

SIZES = [(1366, 768), (1920, 1080), (1280, 720), (390, 844), (360, 800)]
PHASES = (0, .25, .5, .75, 1)


def capture(page, box=None):
    data = page.screenshot(clip=box) if box else page.screenshot()
    return Image.open(BytesIO(data)).convert("RGB")


def check_fit(page):
    bad = page.evaluate("""() => {
        const els = document.querySelectorAll('h1,h2,button,.face,legend,label,p,output,.sheet,.surface')
        return [...els].filter(el=>el.clientWidth && (
          el.scrollWidth > el.clientWidth+2 || el.scrollHeight > el.clientHeight+2 ||
          el.getBoundingClientRect().right > innerWidth+1
        )).map(el=>[el.tagName,el.textContent.slice(0,35),el.scrollWidth,el.clientWidth])
    }""")
    assert not bad, (page.viewport_size, bad)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def settle(page):
    page.wait_for_function("""!document.getAnimations().some(a => a.playState==='running')""")


def freeze(page, selector):
    page.evaluate("""s=>{
      window.samples=document.querySelector(s).getAnimations({subtree:true})
      for(const a of samples) a.pause()
    }""", selector)


def seek(page, fraction):
    page.evaluate("""async f=>{
      const span = Math.max(...samples.map(a=>a.effect.getComputedTiming().endTime))
      for (const a of samples) a.currentTime=span*f
      await new Promise(requestAnimationFrame)
    }""", fraction)


def montage(rows, path, width, height):
    sheet = Image.new("RGB", (width*5, (height+24)*len(rows)), "#071b33")
    draw = ImageDraw.Draw(sheet)
    for j, (name, images) in enumerate(rows):
        for i, frame in enumerate(images):
            x, y = i*width, j*(height+24)
            draw.text((x+7, y+4), f"{name}    {i*25}%", fill="#ffce8c")
            sheet.paste(frame.resize((width, height), Image.Resampling.LANCZOS), (x, y+24))
    sheet.save(path, quality=92)


def hover_test(page, out):
    first = page.locator(".menu button").first
    first.hover()
    freeze(page, ".menu")
    sizes, sweeps, frames = [], [], []
    for f in PHASES:
        seek(page, f)
        sizes.append(first.locator(".start").bounding_box()["width"])
        sweeps.append(first.locator(".band i").bounding_box()["x"])
        frames.append(capture(page, first.bounding_box()))
    assert sizes[0] < 5 and sizes[-1] >= 13.9 and sizes == sorted(sizes), sizes
    assert all(b-a > 50 for a, b in zip(sweeps, sweeps[1:4])), sweeps
    assert abs(sweeps[-1] - sweeps[0]) < 1  # band resets outside the plate
    assert ImageChops.difference(frames[0], frames[2]).getbbox()
    assert first.locator(".face").evaluate("el=>getComputedStyle(el).transform") != "none"
    assert first.evaluate("el=>el.matches('.over') && getComputedStyle(el.querySelector('.start')).opacity==='1'")
    page.mouse.move(3, 3)
    freeze(page, ".menu")
    assert first.locator(".start").evaluate("el=>getComputedStyle(el).opacity") == "0"
    rgb = []
    for f in PHASES:
        seek(page, f)
        rgb.append(capture(page, first.bounding_box()))
        shadow = first.locator(".face").evaluate("el=>getComputedStyle(el).textShadow")
        assert (shadow == "none") == (f == 1), shadow
    montage([("Enter", frames), ("RGB exit", rgb)], out/"hover.png", 369, 60)
    for i in [3, 1, 0, 2, 0, 1, 3, 0]:
        box = page.locator(".menu button").nth(i).bounding_box()
        page.mouse.move(box["x"]+32, box["y"]+22)
        assert page.locator(".over").count() == 1
        assert page.evaluate("document.getAnimations().filter(a=>a.id==='rgb').length") <= 1
    page.mouse.down()
    assert first.evaluate("el=>el.matches(':active')")
    assert page.evaluate("document.getAnimations().some(a=>a.id==='sweep' && a.playState==='running')")
    page.mouse.up()
    settle(page)
    assert page.locator("#work").is_visible() and not page.locator(".over").count()


def lab_frames(page, out, tokens):
    page.select_option("#speed", ".25")
    rows = []
    for effect in tokens["expressive"]:
        # Use real replay handles, including the swap at the curtain midpoint.
        page.select_option("#effect", effect)
        page.locator("#replay").click()
        freeze(page, "#stage")
        assert page.evaluate("samples.some(a=>a.id===document.querySelector('#effect').value)")
        assert str(tokens[effect]["duration"]*4)+" ms" in page.inner_text("#timing")
        frames = []
        for f in PHASES:
            phase = f
            if effect in ("scene", "bars"):
                if f == .5:
                    page.evaluate("samples.forEach(a=>a.finish())")
                    page.wait_for_function("document.querySelector('#sampleArt').style.backgroundImage.includes('day')")
                    freeze(page, "#stage")
                phase = (f*2 if f < .5 else f*2-1)
            seek(page, phase)
            frames.append(capture(page, page.locator("#stage").bounding_box()))
        assert len({im.tobytes() for im in frames}) >= 3, effect
        rows.append((effect, frames))
    montage(rows, out/"effects.jpg", 316, 98)
    page.select_option("#effect", "sweep")
    page.locator("#groups input").nth(1).uncheck()
    assert "0 ms" in page.inner_text("#timing")
    assert not page.evaluate("document.querySelector('#stage').getAnimations({subtree:true}).length")
    page.locator("#groups input").nth(1).check()
    page.select_option("#speed", ".5")
    assert "680 ms" in page.inner_text("#timing")
    page.select_option("#device", "Mobile")
    assert page.locator("#preview").bounding_box()["width"] <= 360
    page.select_option("#device", "PC")
    for level in ("Minimal", "Balanced", "Expressive"):
        page.select_option("#level", level)
        assert ("680 ms" in page.inner_text("#timing")) == (level == "Expressive")
    page.select_option("#speed", "1")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_function("document.getAnimations().length===0")
    page.click("#replay")
    assert not page.evaluate("document.getAnimations().length")


def run(browser, root):
    out = Path(os.environ.get("ECHO_EVIDENCE", root/"tests"/"artifacts"))
    out.mkdir(parents=True, exist_ok=True)
    uri = (root/"examples/playground/index.html").as_uri()
    tokens = json.loads((root/".agents/skills/echo-ui/assets/motion-tokens.json").read_text())
    print("Chrome", browser.version, "evidence", out)
    for width, height in SIZES:
        touch = width < 600
        page = browser.new_page(viewport={"width": width, "height": height},
                                has_touch=touch, is_mobile=touch, offline=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("requestfailed", lambda req: errors.append(req.url))
        page.set_default_timeout(5000)
        page.goto(uri)
        settle(page)
        assert page.evaluate("timing") == tokens
        assert page.input_value("#level") == "Expressive"
        assert page.evaluate("[...document.images].every(i=>i.complete && i.naturalWidth)")
        check_fit(page)
        capture(page).save(out/f"menu-{width}.jpg", quality=93)
        def hit(selector):
            obj = page.locator(selector)
            obj.tap() if touch else obj.click()
        if width == 1366:
            hover_test(page, out)
        else:
            hit(".menu [data-go=work]")
            settle(page)
        check_fit(page)
        hit("#work [data-scene]")
        settle(page)
        assert page.get_attribute("#land", "src") == "day.webp"
        for _ in range(5):
            hit(".sceneNav button:last-child")
        settle(page)
        assert page.get_attribute("#land", "src") == "night.webp"
        assert page.is_hidden("#curtain")
        hit("#work .back")
        settle(page)
        page.evaluate("window.originalArt=document.querySelector('#land')")
        if width == 1280:
            hit(".sceneNav button:last-child")
            assert page.is_visible("#curtain")
            page.emulate_media(reduced_motion="reduce")
            page.wait_for_function("document.getAnimations().length===0")
            assert page.is_hidden("#curtain") and page.get_attribute("#land", "src") == "day.webp"
            hit(".sceneNav button:last-child")
            assert page.get_attribute("#land", "src") == "night.webp"
            page.emulate_media(reduced_motion="no-preference")
            page.wait_for_function("!reduce.matches")
        opener = ".menu [data-open]"
        hit(opener)
        settle(page)
        check_fit(page)
        assert page.evaluate("""originalArt===document.querySelector('#land') &&
            originalArt.getAttribute('src')==='night.webp' &&
            document.activeElement.closest('dialog').id==='settings' &&
            getComputedStyle(document.querySelector('#settings .scrim')).backdropFilter!=='none'""")
        hit("#display label:has([name=screen]):nth-of-type(2)")
        if not touch:
            page.mouse.move(4, 4)
        assert page.locator("[name=screen]").last.is_checked()
        assert page.locator("[name=screen]").last.evaluate(
            "el=>getComputedStyle(el.parentElement).boxShadow!=='none'")
        slider = page.locator("#brightness")
        bounds = slider.bounding_box()
        x, y = bounds["x"], bounds["y"]+bounds["height"]/2
        if touch:
            device = page.context.new_cdp_session(page)
            def drag(event, fraction=None):
                points = [] if fraction is None else [{"x": x+bounds["width"]*fraction, "y": y}]
                device.send("Input.dispatchTouchEvent", {"type": event, "touchPoints": points})
            drag("touchStart", .94)
            for pos in (.85, .72, .55, .40):
                drag("touchMove", pos)
            page.wait_for_function("Number(document.querySelector('#brightness').value)<72")
        else:
            page.mouse.move(x+bounds["width"]-10, y)
            page.mouse.down()
            page.mouse.move(x+bounds["width"]*.4, y, steps=6)
        value = slider.input_value()
        assert 52 < int(value) < 72 and page.inner_text("#brightness + output") == value+"%"
        if touch:
            drag("touchEnd")
            device.detach()
        else:
            page.mouse.up()
        assert slider.input_value() == value
        hit("#blur")
        hit("#controlTab")
        hit("#hints")
        if not touch:
            page.mouse.move(0, 0)
        assert not page.is_checked("#hints") and not page.is_checked("#blur")
        assert page.locator("#controlTab").get_attribute("aria-selected") == "true"
        hit("#lookTab")
        hit("[name=accent][value='#9ee6df']")
        hit("[data-open=confirm]")
        settle(page)
        for _ in range(4):
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement.closest('dialog').id==='confirm'")
        assert page.locator("dialog[open]").count() == 2
        check_fit(page)
        page.keyboard.press("Escape")
        settle(page)
        assert page.evaluate("document.activeElement.matches('[data-open=confirm]')")
        hit("#settings [data-close]")
        settle(page)
        assert page.evaluate("document.activeElement.matches('.menu [data-open]')")
        assert page.evaluate("originalArt===document.querySelector('#land')")
        hit(opener)
        hit("#displayTab")
        assert slider.input_value() == value
        hit("[data-open=confirm]")
        hit("#reset")
        settle(page)
        assert slider.input_value() == "100" and page.is_checked("#blur")
        page.keyboard.press("Escape")
        settle(page)
        if not touch:
            page.keyboard.press("Shift+Tab")
            assert page.evaluate("document.activeElement.matches('.menu [data-go=gallery]:focus-visible')")
            page.keyboard.press("Enter")
        else:
            hit(".menu [data-go=gallery]")
        settle(page)
        check_fit(page)
        hit("#night")
        page.keyboard.press("ArrowRight")
        settle(page)
        assert page.locator("#tiles button").count() == 3
        assert page.get_attribute("#day", "aria-selected") == "true"
        if not touch:
            page.hover("#tiles button:nth-child(2)")
            assert page.locator("#tiles button.over").count() == 1
        scroll = page.evaluate("scrollY")
        hit("#tiles button:nth-child(2)")
        settle(page)
        check_fit(page)
        assert page.inner_text("#artTitle") == "Đảo xa"
        hit("#detail [data-close]")
        settle(page)
        assert abs(page.evaluate("scrollY") - scroll) < 2
        assert page.evaluate("document.activeElement.matches('#tiles button:nth-child(2)')")
        assert page.get_attribute("#day", "aria-selected") == "true"
        hit("#gallery .back")
        settle(page)
        hit(".menu [data-go=lab]")
        settle(page)
        check_fit(page)
        if touch:
            assert not page.locator(".over").count()
        if width == 1366:
            lab_frames(page, out, tokens)
        else:
            page.emulate_media(reduced_motion="reduce")
        hit("#lab > .back")
        hit(opener)
        assert page.is_visible("#settings") and page.evaluate("document.getAnimations().length===0")
        hit("#settings [data-close]")
        assert page.is_hidden("#settings")
        page.evaluate("document.documentElement.style.fontSize='200%'")
        check_fit(page)
        hit(".menu [data-go=lab]")
        check_fit(page)
        assert not errors, errors
        print("Playground", width, height, "touch" if touch else "pointer", "OK")
        page.close()
