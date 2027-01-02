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
  p.locator(f'nav a[href="{id}.html"]').first.tap() if id!='privacy' else p.locator('footer a').first.tap()
  p.wait_for_url(BASE+id+'.html')
  print('NAV',p.title())
 def home():
  p.locator('a[href="index.html"]').first.tap()
  p.wait_for_url(BASE+'index.html')
  print('HOME',p.title())
 def test(name,fn):
  try:fn();print('PASS',name)
  except Exception as ex: print('FAIL',name); traceback.print_exc()
 def metro():
  p.goto(BASE+'index.html');t('metroTab');t('plus5');t('minus5')
  p.locator('#metroPresets button').last.tap();assert txt('bpm')=='115';assert p.locator('#dots button').count()==7
  sel('meter','12/8');sel('subdiv','5');assert p.locator('#subDots i').count()==5
  print('ClickVoice options',p.locator('#clickVoice option').count());
  for v in range(13): sel('clickVoice',str(v))
  t('play');p.wait_for_timeout(1100)
  print('Metronome',txt('play'),txt('barCount'), p.locator('#dots .beat').count(), p.evaluate('clock!==null'))
  assert p.locator('#previewClick').is_disabled() and p.evaluate('clock!==null')
  t('play');assert p.locator('#previewClick').is_enabled() and p.evaluate('clock===null')
  p.reload();t('metroTab');assert p.locator('#meter').input_value()=='12/8' and txt('bpm')=='115'
  p.locator('#tempo').fill('220');assert txt('bpm')=='220'
  sel('meter','4/4');sel('subdiv','4');t('play');p.wait_for_timeout(1490)
  print('220 BPM 4/4 speed',txt('barCount'),txt('bpm'),p.evaluate('[clock!==null,pending.size,bar,beat]'));assert p.evaluate('clock!==null && bar>=1')
  sel('meter','7/8');p.wait_for_timeout(140);print('Playing meter change',txt('barCount'),p.locator('#dots button').count(),p.evaluate('clock!==null'))
  ok=p.locator('#dots button').count()==7 and p.evaluate('clock!==null')
  print('Measure 7/8 visible buttons ok?',ok);assert ok
  p.locator('#metroPresets button').first.tap(); p.wait_for_timeout(100);print('Playing preset change',txt('bpm'),p.locator('#meter').input_value())
  assert p.locator('#dots button').count()==4 and txt('bpm')=='120'
  t('play');p.wait_for_timeout(100);print('Stop with pending cleared?',p.evaluate('[clock===null,pending.size,pendingTimers.size]'))
  assert p.evaluate('clock===null && pending.size===0 && pendingTimers.size===0')
  print('Layout after stop',p.locator('#dots button').count());assert p.locator('#dots button').count()==4
  p.locator('#tempo').fill('220');sel('meter','2/4')
  p.locator('details:has(#gapMode)>summary').tap();sel('countIn','1');sel('gapMode','2:2');sel('incBars','2');sel('incStep','5');p.locator('#incMax').fill('230')
  t('play');p.wait_for_timeout(180);print('Count-in',txt('barCount'));assert 'Giriş' in txt('barCount')
  p.wait_for_timeout(1570);print('Trainer',txt('barCount'),txt('trainerState'),txt('bpm'));assert int(txt('bpm'))>=225
  p.wait_for_timeout(270);print('Trainer 2',txt('barCount'),txt('trainerState'),txt('bpm'))
  t('play');print('Stopped clean',p.evaluate('[clock===null,pending.size,pendingTimers.size]'))
  print('Metro reloaded',txt('bpm'),p.locator('#subdiv').input_value(),p.locator('#meter').input_value())
 metro()
 c.close()
run(check)
