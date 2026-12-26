from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    page=browser.new_page(viewport={'width':1200,'height':630})
    page.goto((root/'fonts.css').as_uri())
    page.set_content("""<base href="%s"><link rel="stylesheet" href="fonts.css">
    <style>
    body{margin:0;background:#faf3e4;color:#33442e;display:flex}
    img{width:620px;height:630px;object-fit:cover}
    div{width:580px;text-align:center;display:grid;align-content:center;gap:18px;outline:2px solid #b99b65;outline-offset:-24px;font:26px Cardo;letter-spacing:3px}
    strong{font:108px/1 'Pinyon Script';letter-spacing:0}
    em{font:italic 54px Cardo;color:#98733f}
    small{letter-spacing:6px}
    </style><img src="couple.jpg"><div><small>THE WEDDING OF</small><strong></strong><em>&amp;</em><strong></strong><span></span></div>""" % (root.as_uri()+'/'))
    page.add_script_tag(path=str(root/'details.js'))
    page.evaluate("""() => {
      const names=document.querySelectorAll('strong')
      names[0].textContent=wedding.groom
      names[1].textContent=wedding.bride
      document.querySelector('span').textContent=new Date(wedding.date.slice(0,10)).toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'})
      return document.fonts.ready
    }""")
    page.screenshot(path=str(root/'share.jpg'),quality=84)
