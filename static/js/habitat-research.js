(() => {
  const exit=document.getElementById('research-exit');
  exit.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||matchMedia('(prefers-reduced-motion: reduce)').matches)return;e.preventDefault();document.getElementById('channel-switch-effect').style.opacity='1';setTimeout(()=>location.href=exit.href,300);});
  const nodes=[...document.querySelectorAll('[data-impact]')];
  const status=document.getElementById('impact-status');
  document.getElementById('run-impact').addEventListener('click',()=>{nodes.forEach(n=>n.classList.add(n.dataset.impact));status.textContent='1 proposed direct change / 4 linked review items. No engineering result implied.';});
  document.getElementById('reset-impact').addEventListener('click',()=>{nodes.forEach(n=>n.classList.remove('direct','review'));status.textContent='Baseline — no change applied.';});
})();