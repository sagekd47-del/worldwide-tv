(function(){
  document.querySelectorAll('.auth-turn-link').forEach(link=>link.addEventListener('click',function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();document.body.classList.add('auth-turning');
    setTimeout(()=>location.href=link.href,260);
  }));
  requestAnimationFrame(()=>document.body.classList.add('auth-open'));
})();
