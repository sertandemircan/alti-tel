from common import *
def test(b):
 c,p=fresh(b)
 for w,h in [(320,568),(375,812),(390,844),(430,932),(844,390),(1366,768)]:
  if w==1366:
   c.close(); c,p=fresh(b,w,h,False)
  p.set_viewport_size({'width':w,'height':h})
  for page in PAGES:
   p.goto(BASE+page+'.html',wait_until='load'); p.wait_for_timeout(80)
   desc=p.evaluate("""() => {const doc=document.documentElement; const over=[...document.querySelectorAll('*')].filter(el=>{const a=el.getBoundingClientRect(); return a.width && a.height && a.right>doc.clientWidth+1.5 && getComputedStyle(el).position!=='fixed' && !el.closest('nav,[hidden],svg') && !el.parentElement.closest('nav,svg')}).map(e=>[e.tagName,e.id||e.className,Math.ceil(e.getBoundingClientRect().right)]); return [doc.scrollWidth,doc.clientWidth,doc.scrollHeight,over.slice(0,7)]}""")
   if desc[0]>desc[1]+1 or (desc[3] and page!='theory'): print('LAYOUT',w,page,desc)
   if os.environ.get('QA_SCREENSHOTS') and w==375:p.screenshot(path=str(W/(page+'.png')))
   if page=='index':
    p.locator("#offline").wait_for(state="visible")
    p.locator('#metroTab').tap() if w<1366 else p.locator('#metroTab').click()
    p.wait_for_timeout(60)
    desc=p.evaluate('''() => [document.documentElement.scrollWidth,document.documentElement.clientWidth]''')
    if desc[0]>desc[1]+1: print('LAYOUT',w,'metronome',desc)
    if os.environ.get('QA_SCREENSHOTS') and w==375:p.screenshot(path=str(W/'metro.png'))
   if page in ['ear','exercises','theory','settings','tabs','index']:
    p.locator('#lang').click()
    p.wait_for_timeout(30)
    if p.evaluate('document.documentElement.scrollWidth>document.documentElement.clientWidth+1'):print('LAYOUT EN',w,page)
    p.locator('#lang').click()
  print('Checked',w,h)
 print('PWA cache',p.evaluate("async()=>await Promise.all((await caches.keys()).map(async k=>[k,(await (await caches.open(k)).keys()).map(x=>x.url.split('/').pop())]))"))
 c.set_offline(True)
 for page in ['','index.html','tabs.html#backing','ear.html','theory.html','privacy.html','exercises.html','settings.html','practice.html','tonlar.html']:
  try:
   p.goto(BASE+page,wait_until='load')
   print('OFFLINE',page,p.title(), p.locator('body').inner_text()[:50])
  except Exception as e:print('OFFLINE FAIL',page,str(e)[:124])
 c.close()
run(test)
