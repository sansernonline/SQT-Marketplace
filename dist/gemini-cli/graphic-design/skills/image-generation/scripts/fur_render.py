#!/usr/bin/env python3
"""Turn flat SVG layers into a soft, furry picture (PNG).

    python fur_render.py job.json --out cat.png

job.json: {"width":400,"height":440,"scale":3,"seed":7,
  "layers":[{"svg":"back.svg"},                       # no "flow": drawn as it is
            {"svg":"body.svg","density":1.0,"width":0.9,
             "flow":[[x,y,angle,length], ...]}]}      # fur is combed along these points
"soft": 0 to 0.7 calms the hairs: less contrast, neater combing (use about 0.5 for a young animal).
"loose": true draws only the hairs, not the shape under them (ear tufts, a chest ruff).
Units are the SVG's own. angle: 0 right, 90 down, 180 left, 270 up. Paths are relative to job.json.
Fur takes its colour from the layer's SVG, so paint light, shadow and markings there.
Exit 0 written, 1 bad job file, 2 no browser.
"""
import argparse, base64, json, shutil, sys
from pathlib import Path

PAGE = """<body style="margin:0"><canvas id=c></canvas><script>
const JOB=__JOB__;
let s=JOB.seed||1; const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const W=JOB.width,H=JOB.height,K=JOB.scale||3,c=document.getElementById('c');c.width=W*K;c.height=H*K;
const g=c.getContext('2d');
const load=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no('bad svg');i.src=u});
function comb(flow,x,y){let a=0,b=0,l=0,t=0;for(const [fx,fy,d,n] of flow){const w=1/((x-fx)**2+(y-fy)**2+30)**1.5,r=d*Math.PI/180;
  a+=Math.cos(r)*w;b+=Math.sin(r)*w;l+=n*w;t+=w}return[Math.atan2(b,a),l/t]}
function fur(px,L){
  const area=W*H, q0=L.soft||0, calm=1-q0, passes=[[.55,1.25,1.5,-.13,.10],[.9,1,1,0,.13],[.75,.85,.65,.09,.12]];
  const waves=[...Array(5)].map(()=>[R()*.16-.08,R()*.16-.08,R()*6]);
  for(const [amount,long,thick,shade,vary] of passes){
    const n=area*amount*(L.density||1);
    for(let i=0;i<n;i++){
      const x=R()*W,y=R()*H,p=((y*K|0)*c.width+(x*K|0))*4; if(px[p+3]<40||R()*250>px[p+3])continue;
      const [dir,len]=comb(L.flow,x,y);
      let clump=0;for(const [u,v,q] of waves)clump+=Math.sin(x*u*4+y*v*4+q); clump/=5;
      const t=dir+(clump*.32+(R()-.5)*.42)*calm, l=len*long*(.65+R()*.7), w=(L.width||.9)*thick*(.6+R()*.6), bend=(R()-.5)*l*.3;
      const k=1+(shade+clump*.05+(R()-.5)*2*vary)*calm, f=j=>Math.max(0,Math.min(255,px[p+j]*k+(k>1?(k-1)*26:0)))|0;
      const X=Math.cos(t),Y=Math.sin(t),mx=x+X*l*.5-Y*bend,my=y+Y*l*.5+X*bend,ex=x+X*l,ey=y+Y*l;
      g.fillStyle=`rgba(${f(0)},${f(1)},${f(2)},.82)`;g.beginPath();g.moveTo(x-Y*w/2,y+X*w/2);
      g.quadraticCurveTo(mx-Y*w/2.6,my+X*w/2.6,ex,ey);g.quadraticCurveTo(mx+Y*w/2.6,my-X*w/2.6,x+Y*w/2,y-X*w/2);g.fill()}}}
(async()=>{for(const L of JOB.layers){const im=await load(L.data);
  if(L.flow){const o=new OffscreenCanvas(c.width,c.height),q=o.getContext('2d');q.drawImage(im,0,0,c.width,c.height);
    const px=q.getImageData(0,0,c.width,c.height).data;if(!L.loose)g.drawImage(im,0,0,c.width,c.height);g.setTransform(K,0,0,K,0,0);fur(px,L);g.setTransform(1,0,0,1,0,0)}
  else g.drawImage(im,0,0,c.width,c.height)}
  document.title='done'})().catch(e=>document.title='error '+e)
</script>"""

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("job"); ap.add_argument("--out", required=True)
    a = ap.parse_args()
    try:
        path = Path(a.job); job = json.loads(path.read_text(encoding="utf-8"))
        job["width"], job["height"]
        for layer in job["layers"]:
            raw = (path.parent / layer["svg"]).read_bytes()
            layer["data"] = "data:image/svg+xml;base64," + base64.b64encode(raw).decode()
    except (OSError, ValueError, KeyError) as e:
        print(f"ERROR job file: {e!r}. Fix the path or key and run again."); return 1
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("ERROR no Playwright. Run: pip install playwright, then: python -m playwright install chromium"); return 2
    with sync_playwright() as p:
        try:
            b = p.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"))
        except Exception as e:
            print(f"ERROR no browser: {str(e).splitlines()[0]}. Run: python -m playwright install chromium"); return 2
        page = b.new_page()
        page.set_content(PAGE.replace("__JOB__", json.dumps(job)))
        page.wait_for_function("document.title!==''", timeout=180000)
        title = page.title()
        if title != "done":
            print(f"ERROR {title}: check that every layer is a valid SVG with xmlns, width and height."); return 1
        data = page.evaluate("document.getElementById('c').toDataURL('image/png')")
        b.close()
    Path(a.out).write_bytes(base64.b64decode(data.split(",")[1]))
    print(f"OK {a.out} {job['width']*job.get('scale',3)}x{job['height']*job.get('scale',3)}")
    return 0

if __name__ == "__main__":
    sys.exit(main())
