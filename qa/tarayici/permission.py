from common import *
def test(b):
 for mode in ['denied','granted']:
  c,p=fresh(b,390,844);p.goto(BASE+'index.html')
  c.grant_permissions(['microphone'] if mode=='granted' else [],origin=BASE.split('/alti')[0])
  print('Mode',mode,p.evaluate("async()=>[typeof navigator.mediaDevices, (await navigator.permissions.query({name:'microphone'})).state]"))
  p.evaluate("""mode=>{const node=new AudioContext(); window.qaStream=node.createMediaStreamDestination().stream;window.qaT=node.createOscillator();qaT.frequency.value=110;const out=node.createMediaStreamDestination();qaT.connect(out);qaT.start();window.qaStream=out.stream;navigator.mediaDevices.getUserMedia=async()=>{if(mode==='denied')throw new DOMException('Denied','NotAllowedError'); await node.resume();return out.stream.clone()}}""",mode)
  print('Diagnostic',p.evaluate("""async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}); const data=s.getTracks().map(t=>[t.kind,t.readyState]);s.getTracks().forEach(t=>t.stop()); return data} catch(e){return [e.name,e.message]}}"""))
  p.locator('#mic').tap();p.wait_for_timeout(900);print('Microphone',p.evaluate('''() => [ctx?.state,!!stream,...['mic','note','delta','info','hint'].map(i=>document.getElementById(i).innerText)]'''))
  if mode=='denied':assert 'reddedildi' in p.locator('#hint').inner_text()
  else:
   assert p.evaluate('!!stream');p.locator('#metroTab').tap();assert p.evaluate('!stream')
  c.close()
run(test)
