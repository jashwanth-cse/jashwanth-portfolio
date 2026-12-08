from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:4173'

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe', args=['--no-sandbox'])
    for width in (320, 390, 600):
        page = browser.new_page(viewport={'width': width, 'height': 844}, is_mobile=True, device_scale_factor=1)
        page.goto(BASE + '/', wait_until='domcontentloaded')
        page.locator('.os-login__signing').wait_for()
        assert not page.locator('.os-login__typing').is_visible(), 'typing intro visible on phone'
        assert page.locator('.os-login__avatar').is_visible()
        page.wait_for_timeout(1650)
        page.screenshot(path=f'reports/phone-intro-{width}.png')
        page.locator('.os-boot').wait_for(state='detached', timeout=12000)
        page.locator('.os-buddy').wait_for()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'home overflows'
        bot = page.locator('.os-buddy')
        initial = bot.bounding_box()
        page.evaluate('window.scrollTo(0, document.body.scrollHeight)')
        page.wait_for_timeout(150)
        after = bot.bounding_box()
        assert initial and after and 0 <= after['y'] <= 30, f'bot not sticky: {initial} / {after}'
        page.screenshot(path=f'reports/phone-home-{width}.png')
        page.get_by_role('button', name='Open Projects').click()
        page.locator('.os-window--open').wait_for()
        page.locator('.os-project-list-mobile__item').first.wait_for()
        assert page.locator('.os-project-list-mobile__item').count() == 8
        assert page.evaluate('document.querySelector(".os-window").scrollWidth <= innerWidth'), 'projects overflow'
        page.screenshot(path=f'reports/phone-projects-{width}.png')
        page.keyboard.press('Escape')
        for app in ('Skills', 'Experience', 'Hackathons', 'Certifications', 'Achievements', 'Resume', 'Contact', 'About'):
            page.get_by_role('button', name='Open ' + app).click()
            page.locator('.os-window--open').wait_for()
            page.locator('.os-window__loading').wait_for(state='detached')
            assert page.evaluate('document.querySelector(".os-window").scrollWidth <= innerWidth'), f'{app} overflows at {width}'
            page.keyboard.press('Escape')
        for slug in ('trainwatch', 'dreamdestiny', 'gestify', 'birthday-platform'):
            page.goto(BASE + '/projects/' + slug + '.html', wait_until='domcontentloaded')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'{slug} detail overflows at {width}'
        print(width, 'intro, home, sticky bot, all app windows, project details: OK')
        page.close()
    browser.close()
