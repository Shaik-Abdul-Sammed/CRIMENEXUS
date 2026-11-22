#!/usr/bin/env python3
"""
CRIMENEXUS Tactical Dossier Screenshot Capture Script.
Uses Playwright to authenticate as Field Investigator and capture 9 high-resolution
screenshots (1920x1080) for the executive DGP appraisal dossier.
Target directory: demo_data/screenshots/police_dossier/
"""

import os
import sys
import time
import asyncio
import logging
from playwright.async_api import async_playwright

logging.basicConfig(level=logging.INFO, format="[%(asctime)s] %(levelname)s: %(message)s")
logger = logging.getLogger("dossier_capturer")

OUTPUT_DIR = "demo_data/screenshots/police_dossier"

PAGES_TO_CAPTURE = [
    ("01_command_dashboard.png", "http://localhost/dashboard", "Command Dashboard"),
    ("02_syndicate_network.png", "http://localhost/network-graph", "Syndicate Network Graph"),
    ("03_live_pursuit.png", "http://localhost/live-tracking", "Live Pursuit Tracking HUD"),
    ("04_tactical_map.png", "http://localhost/map", "Tactical Map Intelligence"),
    ("05_pro_fir_drafting.png", "http://localhost/drafting", "RAG Legal Drafting Engine"),
    ("06_before_after_scenarios.png", "http://localhost", "Dashboard Before/After View"),
    ("07_evidence_vault.png", "http://localhost/evidence", "Cryptographic Evidence Vault"),
    ("08_guardian_trace_hud.png", "http://localhost/guardian-trace", "Guardian Trace SAR Console"),
    ("09_citizen_sentinel.png", "http://localhost/citizen", "Citizen Sentinel Portal"),
]


async def capture_screenshots():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    logger.info("Initializing Playwright Chromium browser...")

    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            args=["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"]
        )
        context = await browser.new_context(viewport={"width": 1920, "height": 1080})
        page = await context.new_page()

        # Step 1: Perform Login as Field Investigator
        logger.info("Navigating to http://localhost/login for authentication...")
        try:
            await page.goto("http://localhost/login", wait_until="domcontentloaded", timeout=15000)
            await asyncio.sleep(2)

            # Look for Field Investigator persona button
            # Note: in UI it is labeled 'Field Investigating Officer (IO)' or 'Field Investigator'
            clicked = False
            for selector in [
                "text=Field Investigating Officer",
                "text=Field Investigator",
                "button:has-text('Field Investigator')",
                "button:has-text('Field Investigating')",
                "div:has-text('Field Investigating Officer (IO)')",
            ]:
                loc = page.locator(selector).first
                if await loc.count() > 0:
                    logger.info(f"Clicking persona button matching '{selector}'...")
                    await loc.click()
                    clicked = True
                    break

            if not clicked:
                logger.warning("Field Investigator button not found directly; attempting fallback click on first role card...")
                first_card = page.locator(".cursor-pointer").first
                if await first_card.count() > 0:
                    await first_card.click()

            await asyncio.sleep(3)
            logger.info("Authentication complete. Proceeding to capture 9 target pages...")
        except Exception as e:
            logger.error(f"Authentication flow encountered an error: {e}. Will attempt direct navigation.")

        # Step 2: Navigate and capture each screenshot
        for filename, url, label in PAGES_TO_CAPTURE:
            target_path = os.path.join(OUTPUT_DIR, filename)
            logger.info(f"Capturing [{label}] from {url} -> {target_path}...")
            try:
                response = await page.goto(url, wait_until="domcontentloaded", timeout=15000)
                if response and response.status == 404:
                    logger.warning(f"Page {url} returned HTTP 404 Not Found. Skipping {filename}.")
                    continue

                # Wait 4 seconds for map tiles, Cytoscape nodes, and charts to animate
                await asyncio.sleep(4)

                await page.screenshot(path=target_path, full_page=False)
                logger.info(f"Successfully saved {filename} ({os.path.getsize(target_path)} bytes)")
            except Exception as e:
                logger.warning(f"Could not capture {filename} from {url}: {e}. Skipping without crash.")

        await browser.close()
        logger.info("All screenshot capture operations concluded.")


def main():
    try:
        asyncio.run(capture_screenshots())
    except KeyboardInterrupt:
        print("\nScreenshot capture interrupted by user.")
    except Exception as e:
        logger.error(f"Fatal error during screenshot capture: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()
