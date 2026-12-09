"""Run against the static export served at http://127.0.0.1:4173/."""
from playwright.sync_api import sync_playwright

URL = 'http://127.0.0.1:4173/'

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True, executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', args=['--no-sandbox'])
    for width, height in ((1440, 900), (390, 844)):
        context = browser.new_context(viewport={'width': width, 'height': height}, reduced_motion='no-preference')
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('console', lambda message: errors.append(message.text) if message.type == 'error' and 'hydration' in message.text.lower() else None)
        page.goto(URL, wait_until='domcontentloaded')
        page.get_by_role('button', name='Skip intro').click()
        page.locator('.os-desktop--pushing').wait_for()
        page.evaluate("window.__dockCLS = 0; new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__dockCLS += entry.value; }).observe({type:'layout-shift', buffered:false})")
        dock = page.locator('.os-shelf')
        buddy = page.locator('.os-buddy')
        assert dock.get_attribute('inert') is not None, 'dock is interactive during push'
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), 'horizontal scrollbar during push'
        page.wait_for_timeout(650)
        dock_box, buddy_box = page.evaluate("() => [document.querySelector('.os-shelf').getBoundingClientRect().toJSON(), document.querySelector('.os-buddy').getBoundingClientRect().toJSON()]")
        assert abs(buddy_box['x'] - (dock_box['x'] + dock_box['width']) + 7) < 8, (width, dock_box, buddy_box)
        page.locator('.os-desktop--done').wait_for(timeout=5000)
        assert page.evaluate('window.__dockCLS') < .01, f'layout shift during dock intro at {width}px'
        dock_box = dock.bounding_box()
        buddy_box = buddy.bounding_box()
        assert abs(dock_box['x'] + dock_box['width'] / 2 - width / 2) < 2, (width, dock_box)
        assert dock.get_attribute('inert') is None, 'dock stays inert'
        assert buddy_box['x'] > width - 160 and buddy_box['x'] < width, (width, buddy_box)
        if width == 390:
            assert buddy_box['y'] < 30, buddy_box
        assert page.get_by_text("Hi! Welcome to Jashwanth's portfolio.").count() == 1
        assert not errors, errors
        page.reload(wait_until='domcontentloaded')
        page.get_by_role('button', name='Skip intro').click()
        page.locator('.os-desktop--done').wait_for(timeout=1000)
        context.close()

    context = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    page = context.new_page()
    page.goto(URL, wait_until='domcontentloaded')
    page.get_by_role('button', name='Skip intro').click()
    page.locator('.os-desktop--done').wait_for(timeout=1000)
    assert page.locator('.os-shelf').get_attribute('inert') is None
    context.close()

    context = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='no-preference')
    page = context.new_page()
    page.goto(URL, wait_until='domcontentloaded')
    page.get_by_role('button', name='Skip intro').click()
    page.locator('.os-desktop--pushing').wait_for()
    page.keyboard.press('Space')
    page.locator('.os-desktop--done').wait_for(timeout=1000)
    assert page.locator('.os-shelf').get_attribute('inert') is None
    page.get_by_role('button', name='Open About').click()
    page.locator('.os-window--open').wait_for()
    context.close()
    context = browser.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='no-preference')
    page = context.new_page()
    page.goto(URL, wait_until='domcontentloaded')
    page.get_by_role('button', name='Skip intro').click()
    page.locator('.os-desktop--pushing').wait_for()
    page.mouse.click(50, 400)
    page.locator('.os-desktop--done').wait_for(timeout=1000)
    context.close()
    browser.close()

print('Dock intro checks passed: desktop, mobile, repeat visit, reduced motion, keyboard skip')
