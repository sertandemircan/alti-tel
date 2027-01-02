from common import *
from reportlab.pdfgen.canvas import Canvas
import io
def test(b):
 c,p=fresh(b,390,844)
 p.goto(BASE+'index.html')
 p.locator('#offline').wait_for(state='visible')
 c.set_offline(True)
 p.goto(BASE+'tabs.html'); p.locator('#empty').wait_for(state='visible')
 f=io.BytesIO();pdf=Canvas(f,pagesize=(200,300))
 for i in range(2):pdf.drawString(30,245,'Local QA Page '+str(i+1));pdf.showPage()
 pdf.save()
 payload={'name':'QA - Review.pdf','mimeType':'application/pdf','buffer':f.getvalue()}
 p.locator('#files').set_input_files(payload);p.locator('#list article').wait_for(state='visible')
 print('Imported',p.locator('#msg').inner_text(),p.locator('#list').inner_text()[:90])
 p.locator('#files').set_input_files(payload);p.wait_for_timeout(350);print('Duplicate',p.locator('#msg').inner_text(),p.locator('#list article').count())
 p.locator('#list article button.grow').first.tap(); p.locator('#reader').wait_for(state='visible')
 p.wait_for_timeout(450);print('First',p.locator('#count').inner_text(),p.locator('#jump').input_value(),p.locator('canvas').evaluate('e=>[e.width,e.height]'))
 p.locator('#next').tap();p.wait_for_timeout(400);print('Second',p.locator('#jump').input_value(),p.locator('#next').is_disabled());p.locator('#zoom').tap();print('Zoom',p.locator('#zoom').inner_text())
 p.locator('#star').tap();p.locator('#stage').tap();p.locator('#back').tap();p.reload();p.locator('#list article').wait_for(state='visible')
 print('Recall after reload offline',p.locator('#list').inner_text()[:100]);assert '2 / 2' in p.locator('#list').inner_text()
 p.locator('#list article button.grow').first.tap();p.locator('#reader').wait_for(state='visible');p.locator('#reader details').last.locator('summary').tap();p.locator('#del').tap();p.locator('#empty').wait_for(state='visible')
 print('PDF delete success')
 c.close()
run(test)
