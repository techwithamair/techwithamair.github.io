"""After npm run build, run python scripts/verify.py [portfolio] with Playwright Chromium."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, os, threading
prefix = '/' + sys.argv[1].strip('/') if len(sys.argv)>1 else ''
class Local(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        if not path.startswith(prefix+'/'):return '/nonexistent'
        return super().translate_path(path[len(prefix):])
    def log_message(self,*args):pass
os.chdir('dist')
server=ThreadingHTTPServer(('127.0.0.1',0),Local)
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)+prefix+'/'
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--disable-gpu'])
 p=b.new_page(reduced_motion='reduce',viewport={'width':1440,'height':950})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r: errors.append(r.url) if r.status>=400 and r.url.startswith(base) else None)
 p.set_default_timeout(6500)
 L=p.locator
 p.goto(base)
 assert L('.work-types h3').count()==3 and 'SIEM' not in L('#skills').text_content()
 L('#allskills').click()
 for i,n in [(1,25),(2,28),(3,4),(0,57)]:
  L('#levels button').nth(i).click()
  assert L('.badge:visible').count()==n,(i,L('.badge:visible').count())
 print('Group and skill checks passed')
 L('.directory button').last.scroll_into_view_if_needed()
 p.wait_for_timeout(450)
 L('.directory button').last.click()
 L('.views button').last.click()
 L('.choices button').last.click()
 L('.expand').click()
 L('.outline-notes summary').first.wait_for()
 assert L('.outline-notes summary').count()==5
 L('.caption .btn').first.click()
 L('article').wait_for()
 print('Project navigation passed',p.url)
 p.goto(base+'blog/')
 assert 'No articles published yet' in L('body').inner_text()
 assert '<item>' not in Path('rss.xml').read_text()
 p.goto(base)
 assert not L('#blog').count() and 'Blog' not in L('nav').inner_text()
 for file in Path('.').rglob('*.html'):
  assert 'Live demo' not in file.read_text()
 print('No sample posts or live demo links')
 L('#theme').click()
 theme=L('html').get_attribute('data-theme')
 p.reload()
 assert theme and theme==L('html').get_attribute('data-theme')
 p.set_viewport_size({'width':390,'height':900})
 L('#menu').click()
 L('nav a').nth(1).click()
 L('.work-types').wait_for()
 print('Theme and mobile navigation passed')
 for file in sorted(Path('.').rglob('*.html')):
  p.goto(base+file.as_posix().removesuffix('index.html'))
  p.evaluate('document.fonts.ready')
  if L('.mermaid').count():L('.mermaid svg').first.wait_for(state='attached')
  for width in [320,390,768,1024,1440]:
   p.set_viewport_size({'width':width,'height':900})
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(file,width)
  print(file,'passed')
 assert not errors,errors
 b.close()
server.shutdown()
