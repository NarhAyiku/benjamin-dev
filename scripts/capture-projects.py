#!/usr/bin/env python3
"""Take the pictures shown in each project's "Read more" window.

    python3 scripts/capture-projects.py            # every project
    python3 scripts/capture-projects.py eventsync  # only some

Writes client/public/projects/{project}/{picture}.webp. Only opens pages that
anyone can see. Needs Playwright and Pillow. The MDCS pictures come from its
static site, so they also need MDCS_SITE=path/to/its/site/folder.
"""
import functools
import http.server
import io
import os
import sys
import threading
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.sync_api import Page, sync_playwright

OUT = Path(__file__).resolve().parent.parent / "client/public/projects"
WIDTH = 1400
PHONE = {"width": 390, "height": 844}

# "pages" become wide pictures: name -> (path, text to scroll to or None).
# "phones" are three paths shown side by side.
SITES = {
    "genglobal": {
        "base": "https://genglobalghana.com",
        "dismiss": "Decline optional",
        "pages": {
            "services": ("/", "Built to supply"),
            "industries": ("/industries", "Six sectors"),
        },
        "phones": ["/", "/services", "/contact?type=rfq"],
    },
    "drillcorp": {
        "base": "https://www.drillcorpresources.com",
        "pages": {
            "services": ("/", "End-to-End Energy Solutions"),
            "partners": ("/partnerships/", "Everything you need on the ground"),
        },
        "phones": ["/", "/services/", "/contact/"],
    },
    "eventsync": {
        "base": "https://eventsync.ikieguy.online",
        "pages": {
            "categories": ("/", "Find the kind of event"),
            "organizers": ("/organizers", None),
        },
        "phones": ["/", "/about", "/organizers"],
    },
    "mdcs": {
        "base": os.environ.get("MDCS_SITE"),
        "pages": {
            "manuscripts": ("/manuscript-workspace/", None),
            "books": ("/ebook-studio/", None),
        },
        "phones": ["/", "/manuscript-workspace/", "/how-it-works/"],
    },
    "benjamin-dev": {
        "base": "https://benjamin-dev-pink.vercel.app",
        "pages": {"home": ("/", None)},
        "phones": ["/", "/work", "/contact"],
    },
}

# Four short steps for apps without public screens, in each brand's colours:
# background, lines, numbers, text.
STEPS = {
    "bookwave": (
        ("#0f1a2e", "#2b3a57", "#f28c28", "#f7f1e8"),
        ["Pick a book", "Choose a voice", "Listen anywhere", "Ask the book questions"],
    ),
    "loadpro": (
        ("#0a1633", "#24376b", "#5b8def", "#ffffff"),
        ["Upload your contacts", "Set up an AI caller", "Start the campaign", "Read every call"],
    ),
    "vs-bites": (
        ("#ece1cb", "#cdbb98", "#4c7a1f", "#55331a"),
        ["Pick a dish", "Choose add-ons", "Pay cash or card", "See your orders"],
    ),
    "taskman": (
        ("#f3f5f2", "#d5ded8", "#1d6b58", "#14201a"),
        ["Add a client", "Move the deal along", "Hand it to delivery", "Plan the sprint"],
    ),
    "medusa-store": (
        ("#fafafa", "#d4d4d4", "#6b6b6b", "#0d0d0d"),
        ["Shopper places an order", "Paystack takes payment", "The shop is told", "Hourly check for missed orders"],
    ),
}

STEPS_PAGE = """<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600&display=swap');
* { box-sizing: border-box; margin: 0 }
body { width: 900px; background: %(back)s; color: %(text)s; font-family: Inter, sans-serif }
ol { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; background: %(line)s; list-style: none; padding: 0 }
li { height: 250px; padding: 36px; background: %(back)s; display: flex; flex-direction: column; justify-content: space-between }
b { font-size: 34px; font-weight: 600; color: %(number)s }
span { font-size: 46px; font-weight: 600; line-height: 1.1; letter-spacing: -0.03em }
</style><ol>%(items)s</ol>"""


def save(image: Image.Image, project: str, name: str) -> None:
    path = OUT / project / f"{name}.webp"
    path.parent.mkdir(parents=True, exist_ok=True)
    image.convert("RGB").save(path, quality=80, method=6)
    print(f"{path.relative_to(OUT)}  {path.stat().st_size // 1024} KB")


def serve(folder: str) -> str:
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *_: object) -> None:
            pass

    handler = functools.partial(Quiet, directory=folder)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{server.server_port}"


def shoot(page: Page, url: str, text: str | None, dismiss: str | None) -> Image.Image:
    page.goto(url, wait_until="load")
    page.wait_for_timeout(2500)
    button = page.get_by_role("button", name=dismiss) if dismiss else None
    if button and button.is_visible():
        button.click()
    if text:
        heading = page.get_by_role("heading", name=text).first
        heading.evaluate("e => scrollTo({top: e.getBoundingClientRect().top + scrollY - 170, behavior: 'instant'})")
    page.wait_for_timeout(2500)
    return Image.open(io.BytesIO(page.screenshot()))


def side_by_side(shots: list[Image.Image]) -> Image.Image:
    gap, width = 60, (WIDTH - 60 * 4) // 3
    height = width * PHONE["height"] // PHONE["width"]
    board = Image.new("RGB", (WIDTH, height + gap * 2), "#1c1c1c")
    mask = Image.new("L", (width, height), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, height - 1), 36, fill=255)
    for index, shot in enumerate(shots):
        phone = shot.convert("RGB").resize((width, height), Image.Resampling.LANCZOS)
        board.paste(phone, (gap + index * (width + gap), gap), mask)
    return board


def main(only: list[str]) -> None:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        for project, site in SITES.items():
            if (only and project not in only) or not site["base"]:
                continue
            base = site["base"] if site["base"].startswith("http") else serve(site["base"])
            dismiss = site.get("dismiss")
            wide = browser.new_context(
                viewport={"width": 1280, "height": 800}, device_scale_factor=WIDTH / 1280
            ).new_page()
            for name, (path, text) in site["pages"].items():
                save(shoot(wide, base + path, text, dismiss), project, name)
            phone = browser.new_context(
                viewport=PHONE, device_scale_factor=2, is_mobile=True
            ).new_page()
            shots = [shoot(phone, base + path, None, dismiss) for path in site["phones"]]
            save(side_by_side(shots), project, "phones")
        for project, (colours, steps) in STEPS.items():
            if only and project not in only:
                continue
            page = browser.new_context(
                viewport={"width": 900, "height": 502}, device_scale_factor=WIDTH / 900
            ).new_page()
            items = "".join(f"<li><b>{n}</b><span>{s}</span></li>" for n, s in enumerate(steps, 1))
            style = dict(zip(("back", "line", "number", "text"), colours), items=items)
            page.set_content(STEPS_PAGE % style, wait_until="networkidle")
            save(Image.open(io.BytesIO(page.screenshot())), project, "steps")
        browser.close()


if __name__ == "__main__":
    main(sys.argv[1:])
