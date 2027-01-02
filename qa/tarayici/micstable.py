from common import *
def test(b):
 c,p=fresh(b,390,844)
 p.goto(BASE+'index.html')
 p.evaluate("""()=>{window.qaStreams=[];window.qaNodes=[];navigator.mediaDevices.getUserMedia=async (opts)=>{const toneSource=ctx.createOscillator();toneSource.frequency.value=110;const out=ctx.createMediaStreamDestination();toneSource.connect(out);toneSource.start();window.qaStreams.push(out.stream);window.qaNodes.push(toneSource);return out.stream};window.freqSamples=[];const orig=window.measure;window.measure=f=>{window.freqSamples.push(f);orig(f)}}""")
 t=lambda name:p.locator('#'+name).tap()
 for i in range(2):
  t('mic')
  for ref in ['440','442','432','440']:
   p.locator('#ref').select_option(ref);p.evaluate('freqSamples.length=0')
   p.wait_for_timeout(1250)
   print('Pass',i,'Ref',ref,'stats',p.evaluate('''() => [ctx.sampleRate,ctx.state,freqSamples.length,Math.min(...freqSamples.slice(4)),Math.max(...freqSamples.slice(4)),freqSamples.filter(f=>Math.abs(f-110)>.5&&f>0).length,...['note','info','delta','hint'].map(x=>$(x).innerText)]'''))
   assert p.locator('#info').inner_text().startswith('110.0 Hz')
  t('metroTab');print('Track state',p.evaluate('qaStreams.map(st=>st.getAudioTracks()[0].readyState)'));t('tuneTab')
 t('mic');p.wait_for_timeout(160);p.locator('header a[href="settings.html"]').tap();p.wait_for_url(BASE+'settings.html');p.wait_for_load_state('domcontentloaded');p.wait_for_timeout(250);p.go_back(wait_until='domcontentloaded');print('Return from settings',p.locator('#mic').inner_text())
 c.close()
run(test)
