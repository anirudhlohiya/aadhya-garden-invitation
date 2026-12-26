from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    for width in [375,1440]:
        page=browser.new_page(viewport={'width':width,'height':812},has_touch=True,reduced_motion='reduce' if width>500 else 'no-preference')
        errors=[]
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('https://www.google.com/**',lambda route:route.abort())
        page.goto(Path(__file__).with_name('index.html').as_uri())
        page.evaluate('document.fonts.ready')
        if width==375: page.screenshot(path='closed.jpg')
        page.tap('#cover')
        if width==375:
            page.wait_for_function("document.querySelector('video').currentTime>1")
            assert page.evaluate("document.querySelector('video').duration==10")
        page.wait_for_selector('.ready',timeout=17000)
        page.wait_for_timeout(3900)
        page.wait_for_selector('#music.playing')
        page.tap('#music')
        page.wait_for_selector('#music:not(.playing)')
        page.tap('#music')
        if width==375: page.screenshot(path='opened.jpg')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        heart=page.locator('#heart')
        heart.scroll_into_view_if_needed()
        rect=heart.bounding_box()
        x,y=rect['x'],rect['y']
        page.mouse.move(x+35,y+65)
        page.mouse.down()
        for a,b in [(200,65),(45,110),(180,135)]: page.mouse.move(x+a,y+b,steps=8)
        page.mouse.up()
        assert page.locator('canvas').is_hidden()
        if width==375:
            assert page.locator('.shower span').count()==155
            page.locator('#countdown').scroll_into_view_if_needed()
            page.wait_for_timeout(2100)
            page.screenshot(path='count.jpg')
        with page.expect_download(): page.click('#calendar')
        page.fill('[name=name]','Test')
        page.select_option('select',index=1)
        page.click('form button')
        assert 'No response' in page.inner_text('[role=status]')
        assert not errors,errors
        print(width,'passed')

