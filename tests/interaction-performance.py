from time import perf_counter
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:4173/'
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', args=['--no-sandbox'])
    for width in (390, 1365):
        page = browser.new_page(viewport={'width': width, 'height': 844}, is_mobile=width < 601, has_touch=width < 601)
        page.goto(BASE, wait_until='domcontentloaded')
        page.evaluate('''() => { window.__longTasks=[]; new PerformanceObserver(list => list.getEntries().forEach(entry => window.__longTasks.push(entry.duration))).observe({entryTypes:['longtask']}) }''')
        if width == 390:
            page.locator('.os-boot').wait_for(state='detached', timeout=12000)
            assert page.get_by_role('button', name='Open Projects').is_enabled()
        else:
            page.get_by_role('button', name='Skip intro').click()
        times = []
        for name in ('Projects', 'Skills', 'Experience', 'Contact'):
            start = perf_counter()
            page.get_by_role('button', name='Open ' + name).click()
            page.locator('.os-window--open').wait_for()
            times.append(round((perf_counter() - start) * 1000))
            assert page.locator('.os-window--open').is_visible()
            if width == 390 and name == 'Projects':
                page.locator('.os-project-list-mobile__item').first.wait_for()
                page.screenshot(path='reports/normal-mobile-projects.png')
            page.keyboard.press('Escape')
            page.locator('.os-window--open').wait_for(state='detached')
        metrics = page.evaluate('''() => ({longTasks:window.__longTasks.length, maxLongTask:Math.round(Math.max(0,...window.__longTasks)), width:document.documentElement.scrollWidth, viewport:innerWidth})''')
        assert metrics['width'] <= metrics['viewport']
        assert max(times) < 350, f'slow response at {width}: {times}'
        print(width, 'app response ms', times, 'long tasks', metrics['longTasks'], 'max ms', metrics['maxLongTask'])
        page.close()
    browser.close()
