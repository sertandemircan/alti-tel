from common import *
import io, json, re, zipfile
def check(b):
 c,p=fresh(b,390,844)
 t=lambda id:p.locator('#'+id).tap()
 txt=lambda id:p.locator('#'+id).inner_text()
 sel=lambda id,v:p.locator('#'+id).select_option(v)
 wait=lambda selector:p.locator(selector).first.wait_for(state='visible')
 def go(id):
  if not p.url.startswith(BASE+'index'):p.goto(BASE+'index.html')
  p.locator(f'nav a[href="{id}.html"]').first.tap() if id!='privacy' else p.locator('footer a[href="privacy.html"]').first.tap()
  p.wait_for_url(BASE+id+'.html')
  print('NAV',p.title())
 def home():
  p.locator('a[href="index.html"]').first.tap()
  p.wait_for_url(BASE+'index.html')
  print('HOME',p.title())
 failed=[]
 def test(name,fn):
  try:fn();print('PASS',name)
  except Exception as ex: failed.append(name);print('FAIL',name);traceback.print_exc()
 def ex():
  p.goto(BASE+'index.html');p.locator('#offline').wait_for(state='visible');go('exercises')
  print('Exercise count',p.locator('#list article').count())
  p.locator('#list article').first.tap();wait('#detail')
  t('bP5');t('sp50');t('playBtn');p.wait_for_timeout(500); print('Exercise metronome',txt('playBtn')); t('playBtn');t('saveBpm');t('toggleDone')
  t('dClose');p.reload();assert p.locator('#list .done').count()>=1
  p.locator('#customBox summary').tap();p.locator('#cxTitle').fill('QA check');t('cxAdd')
  p.reload();print('Custom exercises after reload', p.get_by_text('QA check').count());assert p.get_by_text('QA check').count()==1
  home()
 def theory():
  go('theory')
  print('Theory',p.locator('#scaleSel option').count(),p.locator('#chordSel option').count(),p.locator('#tunSel option').count())
  t('mChord');assert p.locator('#chordSel').is_visible()
  p.locator('#chordSel').select_option(index=2);p.locator('#invSel').select_option(index=1)
  t('flatBtn');print('Chord display',txt('sumTitle'), txt('cdName'),len(p.locator('#chordSvg').inner_html()))
  assert p.locator('#chordSvg').is_visible()
  t('mScale');p.locator('#rootKey').select_option(index=3);sel('posSel','0-4');assert p.locator('#scaleSel').is_visible()
  home()
 def ear():
  go('ear')
  p.locator('#options button').first.tap();print('Ear feedback',txt('feedback'))
  assert txt('feedback'); t('resetStats');print('Stats after reset',txt('stAcc'));assert txt('stAcc')=='—'
  home()
 def tabs():
  p.goto(BASE+'index.html');p.locator('a[href="tabs.html#backing"]').tap();p.wait_for_url(BASE+'tabs.html#backing');p.wait_for_timeout(550)
  print('Backing status',p.locator('#player').evaluate('e=>e.open'), p.locator('#genre option').count(), txt('bandState'),p.locator('#bandForm').is_visible())
  if not p.locator('#bandForm').is_visible():p.locator('#player summary').tap()
  sel('genre','1');t('dMute');t('bSolo');p.locator('#studio summary').tap();t('saveMix')
  print('Mixer',txt('bandState'));p.reload();p.wait_for_timeout(150);print('Mixer recall',p.locator('#genre').input_value(),p.locator('#dMute').get_attribute('aria-pressed'),p.locator('#bSolo').get_attribute('aria-pressed'))
  assert p.locator('#genre').input_value()=='1'
  home()
 def tonlar():
  go('tonlar'); p.wait_for_timeout(350)
  print('Catalog',txt('list')[:130]);p.goto(BASE+'tonlar.html#studio');wait('#studio')
  p.locator('#presetFiles').set_input_files({'name':'test.txt','mimeType':'text/plain','buffer':b'QA'})
  with p.expect_download() as d:t('zip')
  with zipfile.ZipFile(d.value.path()) as z:
   assert z.read('test.txt')==b'QA'
  print('Local ZIP OK');home()
 def privacy():
  go('privacy');home()
 def full_roundtrip():
  go('exercises')
  t('routineToggle');t('preWarm')
  p.locator('header a[href="settings.html"]').tap()
  p.wait_for_url(BASE+'settings.html')
  with p.expect_download() as d:t('exportBtn')
  b=d.value.path().read_bytes()
  data=json.loads(b)['data']
  print('Sections exported',list(data))
  p.evaluate("localStorage.clear()")
  p.locator('#importFile').set_input_files({'name':'qa.json','mimeType':'application/json','buffer':b});p.wait_for_timeout(350)
  t('confirmRestore')
  print('Importing fresh app backup',txt('backupMsg'))
  restored=p.evaluate('Object.fromEntries(Object.entries(localStorage).map(([k,v])=>[k,JSON.parse(v)]))')
  assert all(restored.get(k)==v for k,v in data.items())
  print('Verified unchanged values',len(data))
 for f in [ex,theory,ear,tabs,tonlar,privacy,full_roundtrip]:test(f.__name__,f)
 c.close()
 if failed:raise AssertionError(failed)
run(check)
