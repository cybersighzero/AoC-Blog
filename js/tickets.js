/* EDIT THESE as you go. done = days completed (tombstones), ticketsHave/Total = your TryHackMe room tickets. */
window.AOC=window.AOC||{done:10,ticketsHave:10,ticketsTotal:44};
window.renderTickets=()=>{
  const {ticketsHave:h,ticketsTotal:t}=AOC;
  document.querySelectorAll('.tickets').forEach(el=>{
    el.title='Advent of Cyber room tickets: '+h+' of '+t;
    el.style.setProperty('--w',Math.min(100,h/t*100)+'%');
    el.innerHTML='<span class="tk-label">TICKETS</span><b>'+h+'</b>/'+t+'<span class="tk-bar"><i></i></span>';
  });
};
renderTickets();
