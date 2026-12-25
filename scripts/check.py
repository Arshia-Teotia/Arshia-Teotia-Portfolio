"""Browser smoke test: run after `npm run build` with Playwright installed."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
URL = "http://localhost:5173"
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "artifacts" / "browser-check"
OUT.mkdir(parents=True, exist_ok=True)

SECTIONS = [
    "home",
    "about",
    "skills",
    "projects",
    "pulse",
    "creative",
    "journey",
    "contact",
]
VIEWPORTS = [
    ("desktop", 1440, 900, False),
    ("tablet", 820, 1180, True),
    ("mobile", 390, 844, True),
    ("small", 320, 640, True),
]

failures = []


def check(label, passed, detail=""):
    message = f"{'PASS' if passed else 'FAIL'} {label}"
    if detail:
        message += f": {detail}"
    print(message)
    if not passed:
        failures.append(label)


def page_errors(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on(
        "console",
        lambda message: errors.append(message.text)
        if message.type == "error"
        else None,
    )
    return errors


def has_horizontal_overflow(page):
    return page.evaluate(
        """() => document.documentElement.scrollWidth > window.innerWidth + 1"""
    )


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()

    # Responsive layouts and runtime errors.
    for name, width, height, touch in VIEWPORTS:
        context = browser.new_context(
            viewport={"width": width, "height": height},
            has_touch=touch,
            is_mobile=touch,
        )
        page = context.new_page()
        errors = page_errors(page)
        page.goto(URL, wait_until="load")
        page.wait_for_timeout(900)
        page.screenshot(path=OUT / f"{name}-home.png", full_page=True)

        for section_id in SECTIONS:
            section = page.locator(f"#{section_id}")
            check(f"{name}: section #{section_id} exists", section.count() == 1)
            if section.count():
                section.scroll_into_view_if_needed()
                page.wait_for_timeout(180)
                if name in ("desktop", "mobile"):
                    page.screenshot(
                        path=OUT / f"{name}-{section_id}.png",
                        full_page=False,
                    )

        check(
            f"{name}: no horizontal page overflow",
            not has_horizontal_overflow(page),
        )
        check(f"{name}: no browser errors", not errors, "; ".join(errors[:4]))
        context.close()

    # Main navigation, Creative Corner interactions, and article routing.
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    errors = page_errors(page)
    page.goto(URL, wait_until="load")
    page.wait_for_timeout(700)

    
    nav = page.locator(".nav nav")
    for label, section_id in [
        ("Home", "home"),
        ("About", "about"),
        ("Skills", "skills"),
        ("Projects", "projects"),
        ("IndiaAI Pulse", "pulse"),
        ("Creative Corner", "creative"),
        ("Experience", "journey"),
        ("Contact", "contact"),
    ]:
        link = nav.get_by_role("link", name=label, exact=True)
        exists = link.count() == 1

        if exists:
            link.click()

            try:
                page.wait_for_function(
                    """label => {
                        const active = document.querySelector(
                            '.nav nav a[aria-current="location"]'
                        );
                        return active?.textContent?.trim() === label;
                    }""",
                    arg=label,
                    timeout=5000,
                )
                check(f"navigation: {label}", True)
            except Exception:
                current = nav.locator(
                    'a[aria-current="location"]'
                ).all_inner_texts()
                check(
                    f"navigation: {label}",
                    False,
                    f"expected {label}, got {current}",
                )
        else:
            check(
                f"navigation: {label}",
                False,
                "link not found",
            )


    book = page.get_by_role("button", name="Open Her Table Was Round")
    if book.count() == 1:
        book.click()
        check(
            "Creative Corner: poem book opens",
            page.get_by_role("button", name="Close Her Table Was Round").count() == 1,
        )
        page.get_by_role("button", name="Close Her Table Was Round").click()
    else:
        check("Creative Corner: poem book opens", False, "book button not found")

    featured = page.locator("a.featured")
    if featured.count():
        featured.first.click()
        page.wait_for_timeout(500)
        check("article: featured article opens", page.locator("#article-h").count() == 1)
        page.screenshot(path=OUT / "desktop-article.png", full_page=True)
        back = page.get_by_role("button", name="Back to Creative Corner")
        if back.count():
            back.first.click()
            page.wait_for_timeout(500)
            check("article: back to Creative Corner", page.locator("#creative").count() == 1)
        else:
            check("article: back to Creative Corner", False, "back button not found")
    else:
        check("article: featured article opens", False, "featured article link not found")

    check("desktop interactions: no browser errors", not errors, "; ".join(errors[:4]))
    page.close()

    # Mobile navigation.
    mobile = browser.new_page(
        viewport={"width": 390, "height": 844},
        has_touch=True,
        is_mobile=True,
    )
    mobile_errors = page_errors(mobile)
    mobile.goto(URL, wait_until="load")
    toggle = mobile.get_by_role("button", name="Open navigation menu")
    check("mobile navigation: menu button exists", toggle.count() == 1)
    
    if toggle.count():
        toggle.click()

        contact_link = mobile.locator(".nav nav").get_by_role(
            "link", name="Contact", exact=True
        )
        contact_link.click()

        try:
            mobile.wait_for_function(
                """() => {
                    const active = document.querySelector(
                        '.nav a[aria-current="location"]'
                    );
                    return active?.textContent?.trim() === 'Contact';
                }""",
                timeout=5000,
            )
            check("mobile navigation: Contact link works", True)
        except Exception:
            current = mobile.locator(
                '.nav a[aria-current="location"]'
            ).all_inner_texts()
            check(
                "mobile navigation: Contact link works",
                False,
                f"expected Contact, got {current}",
            )

    check("mobile navigation: no browser errors", not mobile_errors, "; ".join(mobile_errors[:4]))
    mobile.close()

    # Reduced-motion preference.
    reduced = browser.new_page(
        viewport={"width": 1440, "height": 900},
        reduced_motion="reduce",
    )
    reduced.goto(URL, wait_until="load")
    reduced.wait_for_timeout(300)
    check(
        "reduced motion: custom cursor disabled",
        reduced.evaluate("!document.documentElement.classList.contains('has-cursor')"),
    )
    reduced.close()

    browser.close()

print(f"\nScreenshots saved to: {OUT}")
print(f"Result: {len(failures)} failure(s)")
sys.exit(1 if failures else 0)
