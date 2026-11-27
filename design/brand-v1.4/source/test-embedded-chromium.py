from pathlib import Path
from playwright.sync_api import sync_playwright
import re,base64,mimetypes,json
p=Path(__file__).resolve().parents[1]; css=(p/'integration/monolith.css').read_text(); html=(p/'preview/index.html').read_text(); js=(p/'integration/monolith-motion.mjs').read_text().replace('export ',''); html=re.sub(r'<script type="module">.*?</script>','',html,flags=re.S); html=html.replace('<link rel="stylesheet" href="/integration/monolith.css">','<style>'+css+'</style>'); results={}; errors=[]
def embedded(scene):
 h=html
 if scene=='accessible':h=h.replace('/stonava/backgrounds/hero-reference.webp','/stonava/backgrounds/hero-accessible.webp').replace('/stonava/backgrounds/hero-mobile.webp','/stonava/backgrounds/hero-mobile-accessible.webp')
 def data(m):
  path=p/'public'/m.group(0).lstrip('/');return 'data:'+mimetypes.guess_type(path)[0]+';base64,'+base64.b64encode(path.read_bytes()).decode()
 return re.sub(r'/stonava/[\w/.-]+\.(?:png|webp|svg)',data,h)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(viewport={'width':1672,'height':941},device_scale_factor=1);page.on('pageerror',lambda e:errors.append(str(e)))
 def init(scene='reference',manual=True):
  page.set_content(embedded(scene),wait_until='load');page.evaluate('Promise.all([...document.images].map(i=>i.decode()))');page.add_script_tag(content=js+'\nwindow.__monolith=mountMonolith(document.querySelector("#hero"),{manual:'+str(manual).lower()+',replay:true});');page.add_script_tag(content='const toggle=document.querySelector(".stonava-hero__menu-toggle"),nav=document.querySelector("nav");toggle.onclick=()=>{let open=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(open));nav.dataset.open=String(open)};')
 init()
 for t in [.75,1.35,2.3,2.85,3.55,4.5]:
  page.evaluate(f'window.__monolith.setTime({t})');page.screenshot(path=str(p/'qa'/f'frame-{t:.2f}.png'),animations='disabled')
 results['final_logo_transform']=page.locator('[data-monolith-logo]').evaluate('e=>getComputedStyle(e).transform');results['desktop_overflow']=page.evaluate('document.documentElement.scrollWidth>innerWidth');results['final_same_nodes']=page.locator('[data-piece]').count()==4
 # fresh page to avoid previous listener bindings and global consts
 page.close();page=b.new_page(viewport={'width':1672,'height':941});page.on('pageerror',lambda e:errors.append(str(e)));init('accessible');page.screenshot(path=str(p/'qa'/'desktop-accessible.png'))
 page.close();page=b.new_page(viewport={'width':390,'height':844});page.on('pageerror',lambda e:errors.append(str(e)));init('accessible');page.screenshot(path=str(p/'qa'/'mobile-accessible.png'));results['mobile_overflow']=page.evaluate('document.documentElement.scrollWidth>innerWidth');page.locator('.stonava-hero__menu-toggle').click();results['mobile_menu_visible']=page.locator('nav').is_visible();page.locator('.stonava-hero__menu-toggle').click();page.evaluate('window.__monolith.setTime(1.2)');page.locator('[data-skip]').click();results['skip_restores_logo']=page.locator('[data-monolith-logo]').evaluate('e=>getComputedStyle(e).transform')=='none'
 page.close();page=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce');page.on('pageerror',lambda e:errors.append(str(e)));init(manual=False);page.wait_for_timeout(300);results['reduced_motion']=not page.locator('[data-skip]').is_visible()
 page.close();page=b.new_page(viewport={'width':1280,'height':720});page.on('pageerror',lambda e:errors.append(str(e)));init(manual=False);page.wait_for_selector('[data-skip]:visible',timeout=3000);page.wait_for_selector('[data-skip]',state='hidden',timeout=6500);results['normal_completion']=page.locator('[data-monolith-logo]').evaluate('e=>getComputedStyle(e).transform')=='none'
 results['errors']=errors;results['test_mode']='Chromium embedded local files via data URLs; direct localhost navigation blocked by administrator. SessionStorage on a served origin not verified.';b.close()
(p/'qa'/'browser-results.json').write_text(json.dumps(results,indent=2));print(results)
