from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,mimetypes,subprocess,io
p=Path(__file__).resolve().parents[1]; css=(p/'integration/monolith.css').read_text(); html=(p/'preview/index.html').read_text(); js=(p/'integration/monolith-motion.mjs').read_text().replace('export ','');
html=html.replace('<link rel="stylesheet" href="/integration/monolith.css">','<style>'+css+'</style>'); html=html.replace("import {mountMonolith} from '/integration/monolith-motion.mjs';",js+'\n').replace('<script type="module">','<script>')
def data(m):
 path=p/'public'/m.group(0).lstrip('/');return 'data:'+mimetypes.guess_type(path)[0]+';base64,'+base64.b64encode(path.read_bytes()).decode()
standalone=re.sub(r'/stonava/[\w/.-]+\.(?:png|webp|svg)',data,html)
(p/'MONOLITH-PREVIEW.html').write_text(standalone)
# Capture real Chromium frames of the same DOM animation, not an independently mocked movie.
html=re.sub(r'<script>.*?</script>','',standalone,flags=re.S)
mp4=p/'public/stonava/animation/monolith-preview.mp4'; webm=p/'public/stonava/animation/monolith-preview.webm'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(viewport={'width':1280,'height':720},device_scale_factor=1);page.set_content(html,wait_until='load');page.evaluate('Promise.all([...document.images].map(i=>i.decode()))');page.add_script_tag(content=js+'\nwindow.__monolith=mountMonolith(document.querySelector("#hero"),{manual:true});');
 # 24 fps output, with final static frame held 1s
 ff=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-r','24','-i','-','-an','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(mp4)],stdin=subprocess.PIPE)
 last=None
 for i in range(109):
  page.evaluate(f'window.__monolith.setTime({min(i/24,4.5)})');last=page.screenshot(type='jpeg',quality=91,animations='disabled');ff.stdin.write(last)
 for i in range(23):ff.stdin.write(last)
 ff.stdin.close(); code=ff.wait();b.close();assert code==0
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(mp4),'-an','-c:v','libvpx-vp9','-crf','30','-b:v','0','-deadline','good','-cpu-used','4',str(webm)],check=True)
print(mp4.stat().st_size,webm.stat().st_size)
