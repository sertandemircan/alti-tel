from common import *
def test(b):
 c,p=fresh(b,390,844)
 t=lambda id:p.locator('#'+id).tap()
 txt=lambda id:p.locator('#'+id).inner_text()
 def upload(data):
  p.locator('#importFile').set_input_files({'name':'example.json','mimeType':'application/json','buffer':json.dumps(data).encode('utf-8')})
  p.wait_for_timeout(280)
 def backup():
  with p.expect_download() as d:t('exportBtn')
  return json.loads(d.value.path().read_bytes())
 def stored():return p.evaluate('Object.fromEntries(Object.entries(localStorage).filter(([k,v])=>k.startsWith("altitel")))')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(BASE+'index.html'); p.locator('#offline').wait_for(state='visible')
 p.locator('a[href="exercises.html#routine"]').tap();p.wait_for_url(BASE+'exercises.html#routine')
 assert p.locator('#routine').evaluate('e=>e.open')
 assert not p.locator('nav a[href="practice.html"]').count()
 t('preWarm');p.locator('#newName').fill('TestQA');p.locator('#newMin').fill('2');t('addBtn')
 assert txt('timerDisplay')=='05:00'
 p.locator('header a[href="settings.html"]').tap()
 p.wait_for_url(BASE+'settings.html')
 bkup=backup();print('Backup',bkup['version'],list(bkup['data'].keys()))
 p.locator('a[href="exercises.html#routine"]').tap()
 p.wait_for_url(BASE+'exercises.html#routine')
 t('skipBtn');print('Immediately skipped',txt('curLabel'),txt('stTotal'),txt('timerDisplay'));assert txt('stTotal')=='0'
 p.locator('#routineList .item').last.locator('button').first.tap()
 assert txt('timerDisplay')=='02:00'
 t('startBtn');p.wait_for_timeout(1150);print('Running timer',txt('timerDisplay'));assert txt('timerDisplay')=='01:59'
 p.locator('header a[href="settings.html"]').tap()
 p.wait_for_url(BASE+'settings.html')
 tdata='altitel-practice-v3'
 p.evaluate("localStorage.setItem('altitel-practice-v3',JSON.stringify({routine:[{name:'New',min:9}],logs:[]}))")
 before=stored()
 upload(bkup)
 assert before==stored()
 t('cancelRestore')
 assert before==stored()
 upload(bkup);t('confirmRestore')
 assert json.loads(stored()[tdata])==bkup['data'][tdata]
 p.goto(BASE+'practice.html');p.wait_for_url(BASE+'exercises.html#routine')
 print('Returned from settings after import',txt('curLabel'),txt('timerDisplay'),txt('startBtn'))
 assert txt('timerDisplay')=='05:00' and 'Başlat' in txt('startBtn') and 'TestQA' in txt('routineList')
 p.locator('header a[href="settings.html"]').tap();p.wait_for_url(BASE+'settings.html')
 before=stored()
 for payload in [{'altitel-practice-v3':{'routine':[None],'logs':None},'altitel1':{'inst':-2}}, {'altitel1': {'inst':-2}}, {'altitel1':{'inst':1,'preset':153}}, {'altitel-practice-v3':{'routine':[{'name':'Bad','min':-4}],'logs':[]}}, {'altitel-custom-ex-v3':[None]}, {'altitel-exercises-v2':{'bad':None}}, {'altitel1':{'meter':'NaN','levels':[None]}}]:
  upload({'app':'tonel','version':'4.7.0','data':payload})
  v=stored();print('Validation',payload,'unchanged?',before==v,txt('backupMsg'))
  assert before==v, 'Corrupt backup mutated localStorage'
 p.goto(BASE+'index.html');assert p.locator('#instrument option').count()==5
 print('Reload index',p.locator('#instrument').input_value(),'errors',errors)
 assert not errors
 c.close()
run(test)
