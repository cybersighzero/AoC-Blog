/* Room-to-room transition between daily pages. Each day stays a real URL (day/NN/).
   Scroll past the bottom OR click a prev/next link -> veil rises, next page fetched, history updated,
   theme CSS + #stage swapped -> veil lifts. Back/forward use popstate. Any failure = normal navigation. */
(()=>{
  const B=document.body,$=s=>document.querySelector(s);
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  const veil=document.createElement('div');veil.id='veil';B.appendChild(veil);
  let p=0,busy=false,last=0,pending=null;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const bottom=()=>innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  const live=()=>{veil.style.transition='opacity .15s linear';};
  function setP(v){
    p=Math.max(0,Math.min(1,v));
    live();
    veil.style.background=B.dataset.nextBg||'#000';
    veil.dataset.label=B.dataset.nextLabel||'';
    veil.style.opacity=p*.97; FX.fade(1-p);
    const b=$('.gate-bar i'); if(b)b.style.transform='scaleX('+p+')';
    if(p>=1&&!busy&&B.dataset.next)go(B.dataset.next,true);
  }
  function pull(d){ if(busy||!B.dataset.next||!bottom())return; last=performance.now(); setP(p+d); }
  addEventListener('wheel',e=>{ if(busy)return; if(e.deltaY>0)pull(e.deltaY/1000); else if(p>0)setP(p+e.deltaY/600); },{passive:true});
  let ty=0;
  addEventListener('touchstart',e=>{ty=e.touches[0].clientY;},{passive:true});
  addEventListener('touchmove',e=>{if(busy)return;const y=e.touches[0].clientY,d=ty-y;ty=y; if(d>0)pull(d/450); else if(p>0)setP(p+d/350);},{passive:true});
  setInterval(()=>{ if(!busy&&p>0&&performance.now()-last>450)setP(p-.05); },50); // pull relaxes if the reader stops

  async function go(url,push){
    if(busy){pending={url,push};return;}   // never drop a click / back button mid-transition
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
      for(const a of ['day','fx','next','bg','label','nextBg','nextLabel']){ if(doc.body.dataset[a]!==undefined)B.dataset[a]=doc.body.dataset[a]; else delete B.dataset[a]; }
      $('#stage').innerHTML=doc.querySelector('#stage').innerHTML;
      document.title=doc.title; scrollTo(0,0); FX.set(B.dataset.fx);
      await wait(60);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        B.classList.remove('entering');
        veil.style.transition='opacity 1.8s ease';veil.style.opacity=0;FX.fade(1);
      }));
      p=0; await wait(1900); live();
    }catch(e){ busy=false; push?location.href=base:location.reload(); return; }
    busy=false;
    if(pending){const n=pending;pending=null;go(n.url,n.push);}
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-soft]');
    if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0){e.preventDefault();go(a.href,true);}
  });
  addEventListener('popstate',()=>go(location.href,false));
})();
