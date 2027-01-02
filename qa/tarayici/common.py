import sys, os, pathlib, http.server, threading, time, json, traceback
from playwright.sync_api import sync_playwright
W=pathlib.Path(__file__).resolve().parent
BINARY=os.environ.get('CHROME',None)
SITE=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'src').resolve()
PORT=int(os.environ.get('PORT','8211'))
BASE=f'http://127.0.0.1:{PORT}/alti-tel/'
PAGES=['index','exercises','theory','ear','settings','tabs','tonlar','privacy']
class Serve(http.server.SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args, directory=SITE, **kwargs)
 def log_message(self,*args):pass
 def translate_path(self,path):
  return super().translate_path(path.removeprefix('/alti-tel'))
def run(fn):
 with http.server.ThreadingHTTPServer(('127.0.0.1',PORT), Serve) as h:
  t=threading.Thread(target=h.serve_forever, daemon=True); t.start()
  try:
   with sync_playwright() as p:
    b=p.chromium.launch(executable_path=BINARY,headless=True,args=['--use-fake-device-for-media-stream','--disable-gpu','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--disable-component-update','--disable-sync','--disable-default-apps','--disable-domain-reliability','--mute-audio','--disable-client-side-phishing-detection'])
    print('Chromium', b.version, 'Site', SITE.name)
    try: fn(b)
    finally: b.close()
  finally:h.shutdown()
def fresh(b,width=375,height=812,mobile=True):
 c=b.new_context(viewport={'width':width,'height':height},is_mobile=mobile,has_touch=mobile,locale='tr-TR',timezone_id='Europe/Istanbul')
 c.route('**/*',lambda route:route.continue_() if route.request.url.startswith((BASE,'blob:','data:')) else route.abort())
 p=c.new_page(); p.set_default_timeout(4500)
 p.on('pageerror',lambda e: print('ERROR',p.url,e))
 p.on('console',lambda m: print('CONSOLE',p.url,m.type,m.text[:240]) if m.type in ['error','warning'] else None)
 p.on('response',lambda r: print('HTTP',r.status,r.url) if r.status>=400 else None)
 p.on('requestfailed',lambda r: print('REQUESTFAILED',r.url[:100],r.failure) if not r.failure.endswith('ERR_ABORTED') else None)
 p.on('dialog',lambda d:d.accept())
 return c,p
