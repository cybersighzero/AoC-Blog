/* Builds the 24 tombstones. Tweak look per stone via the CSS vars set below (--r tilt, --y drop). */
(()=>{
  const DONE=2; // days completed: bump this each time you finish a day
  const grid=document.getElementById('days');
  let s=7;const rnd=()=>(s=(s*9301+49297)%233280)/233280; // seeded: layout stays "random" but stable
  for(let i=1;i<=24;i++){
    const n=String(i).padStart(2,'0'),a=document.createElement('a');
    a.className='tomb'+(i<=DONE?' open':'');
    a.href='day/'+n+'/';
    a.style.setProperty('--r',((rnd()-.5)*9).toFixed(1)+'deg');
    a.style.setProperty('--y',Math.round(rnd()*30-8)+'px');
    a.innerHTML='<span class="rip">CASE</span><b>'+n+'</b><span class="dig">'+(i<=DONE?'case closed':'on call')+'</span>';
    a.setAttribute('aria-label','Day '+n);
    grid.appendChild(a);
  }
})();
