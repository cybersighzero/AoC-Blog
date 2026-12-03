/* Room-to-room transition between daily pages. Each day stays a real URL (day/NN/).
   Scroll past the bottom OR click a prev/next link -> veil rises, next page fetched, history updated,
   theme CSS + #stage swapped -> veil lifts. Back/forward use popstate. Any failure = normal navigation. */
(()=>{
  const B=document.body,$=s=>document.querySelector(s);
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  const veil=document.createElement('div');veil.id='veil';B.appendChild(veil);
  let p=0,dir=0,busy=false,last=0,pending=null,lock=0;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const bottom=()=>innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  const top=()=>scrollY<=0;
  const jump=y=>scrollTo({top:y,behavior:'instant'}); // html has smooth scrolling; page swaps must not animate
  const live=()=>{veil.style.transition='opacity .15s linear';};
  function setP(v){
    p=Math.max(0,Math.min(1,v)); if(p===0)dir=0;
    live();
    const k=dir===-1?'prev':'next';
    veil.style.background=B.dataset[k+'Bg']||'#000';
    veil.dataset.label=B.dataset[k+'Label']||'';
    veil.style.opacity=p*.97; FX.fade(1-p);
    const bar=$('.gate-bar.'+(dir===-1?'up':'dn')+' i'); if(bar)bar.style.transform='scaleX('+p+')';
    document.querySelectorAll('.gate-bar i').forEach(i=>{if(i!==bar)i.style.transform='scaleX(0)';});
    if(p>=1&&!busy&&dir)go(B.dataset[k],true,dir);
  }
  // d > 0 = reader pushing down (towards next day), d < 0 = pushing up (towards previous day)
  function input(d){
    if(busy||performance.now()<lock)return;
    if(p===0){ if(d>0&&B.dataset.next&&bottom())dir=1; else if(d<0&&B.dataset.prev&&top())dir=-1; else return; }
    last=performance.now(); setP(p+d*dir);
  }
  addEventListener('wheel',e=>input(e.deltaY/1000),{passive:true});
  let ty=0;
  addEventListener('touchstart',e=>{ty=e.touches[0].clientY;},{passive:true});
  addEventListener('touchmove',e=>{const y=e.touches[0].clientY,d=ty-y;ty=y;input(d/420);},{passive:true});
  addEventListener('keydown',e=>{ if(e.key==='ArrowUp'||e.key==='PageUp'||e.key==='Home')input(-.12); else if(e.key==='ArrowDown'||e.key==='PageDown'||e.key==='End')input(.12); });
  setInterval(()=>{ if(!busy&&p>0&&performance.now()-last>450)setP(p-.05); },50); // pull relaxes if the reader stops

  async function go(url,push,d=1){
    if(busy){pending={url,push,d};return;}   // never drop a click / back button mid-transition
    busy=true;
    const base=new URL(url,location.href).href;
    veil.style.transition='opacity .7s';veil.style.opacity=1;FX.fade(0);
    try{
      const [html]=await Promise.all([fetch(base).then(r=>{if(!r.ok)throw 0;return r.text();}),wait(800)]);
      const doc=new DOMParser().parseFromString(html,'text/html');
      if(!doc.querySelector('#stage'))throw 0;
      veil.style.background=doc.body.dataset.bg||'#000';veil.dataset.label=doc.body.dataset.label||'';
      if(push)history.pushState(null,'',base); // before swap so relative asset URLs resolve
      const nl=doc.querySelector('#day-theme');
      await new Promise(res=>{const l=document.createElement('link');l.rel='stylesheet';
        l.href=new URL(nl.getAttribute('href'),base).href;l.onload=l.onerror=res;l.id='theme-new';document.head.appendChild(l);});
      $('#day-theme').remove();$('#theme-new').id='day-theme';
      B.className='day entering '+[...doc.body.classList].filter(c=>c!=='day').join(' ');
      for(const a of ['day','fx','next','bg','label','nextBg','nextLabel','prev','prevBg','prevLabel']){ if(doc.body.dataset[a]!==undefined)B.dataset[a]=doc.body.dataset[a]; else delete B.dataset[a]; }
      $('#stage').innerHTML=doc.querySelector('#stage').innerHTML;
      if(window.renderTickets)renderTickets(); document.title=doc.title; jump(d===-1?document.documentElement.scrollHeight:0); lock=performance.now()+1500; FX.set(B.dataset.fx);
      await wait(60);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        B.classList.remove('entering');
        veil.style.transition='opacity 1.8s ease';veil.style.opacity=0;FX.fade(1);
      }));
      p=0;dir=0; await wait(1900); live();
    }catch(e){ busy=false; push?location.href=base:location.reload(); return; }
    busy=false;
    if(pending){const n=pending;pending=null;go(n.url,n.push,n.d);}
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-soft]');
    if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0){e.preventDefault();go(a.href,true,+(a.dataset.dir||1));}
  });
  addEventListener('popstate',()=>go(location.href,false));
})();
