/* Lightweight weather canvas. FX.set('rain'|'snow'|'none'), FX.fade(0..1). One canvas, no libraries. */
window.FX=(()=>{
  const c=document.getElementById('fx'); if(!c) return {set(){},fade(){}};
  const x=c.getContext('2d'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode='none',items=[],w=0,h=0,raf=0;
  const R=Math.random;
  function size(){w=c.width=innerWidth;h=c.height=innerHeight;build();}
  function build(){
    const n=Math.floor((mode==='rain'?Math.min(170,w/7):Math.min(110,w/12))/(reduce?3:1));
    items=Array.from({length:mode==='none'?0:n},()=>({x:R()*w,y:R()*h,l:10+R()*16,v:mode==='rain'?13+R()*9:.5+R()*1.2,r:1+R()*2.4,s:R()*6.28,red:R()<.2}));
  }
  function tick(){
    x.clearRect(0,0,w,h);
    if(mode==='rain'){
      x.lineWidth=1.3;
      for(const col of [0,1]){
        x.strokeStyle=col?'rgba(176,24,34,.85)':'rgba(170,175,190,.35)';x.beginPath();
        for(const d of items){ if(d.red!==!!col) continue;
          x.moveTo(d.x,d.y);x.lineTo(d.x-d.l*.18,d.y+d.l);
          d.y+=d.v;d.x-=d.v*.18; if(d.y>h){d.y=-20;d.x=R()*w+60;} }
        x.stroke();
      }
    }else if(mode==='snow'){
      x.fillStyle='rgba(232,223,200,.8)';x.beginPath();
      for(const d of items){d.s+=.012;d.y+=d.v;d.x+=Math.sin(d.s)*.5;
        if(d.y>h){d.y=-6;d.x=R()*w;} x.moveTo(d.x+d.r,d.y);x.arc(d.x,d.y,d.r,0,6.3);}
      x.fill();
    }
    raf=requestAnimationFrame(tick);
  }
  function start(){cancelAnimationFrame(raf);if(mode!=='none'&&!document.hidden)tick();else x.clearRect(0,0,w,h);}
  addEventListener('resize',size);
  document.addEventListener('visibilitychange',start);
  return {set(m){mode=m||'none';build();start();},fade(o){c.style.opacity=o;}};
})();
FX.set(document.body.dataset.fx);
