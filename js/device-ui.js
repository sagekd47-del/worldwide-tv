/* SavageTech TV Universal Device UI + D-Pad navigation */
(function(){
  const ua=navigator.userAgent||'';
  const isTV=/SMART-TV|SMARTTV|HbbTV|VIDAA|Tizen|webOS|NetCast|Android TV|Google TV|AFT[A-Z0-9]|BRAVIA|TV;|Roku|Viera/i.test(ua) || (/(Android)/i.test(ua) && !/Mobile/i.test(ua));
  const isIPhone=/iPhone|iPod/i.test(ua);
  const isIPad=/iPad/i.test(ua) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  const isAndroid=/Android/i.test(ua) && !isTV;
  const isLaptop=!isTV&&!isIPhone&&!isIPad&&!isAndroid;
  document.body.classList.add(isTV?'device-tv':isIPhone?'device-iphone':(isIPad?'device-ipad':isAndroid?'device-android':'device-desktop'));
  document.documentElement.classList.add(isTV?'tv-browser':'standard-browser');
  const interactive='a[href],button,input,select,textarea,[role="button"],[role="link"],[tabindex]';
  function enabled(el){return !el.disabled && el.getAttribute('aria-hidden')!=='true' && el.tabIndex!==-1 && el.getClientRects().length>0;}
  function candidates(){return [...document.querySelectorAll(interactive)].filter(enabled);}
  function scrollInto(el){
    if(!el)return;
    try{el.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'});}
    catch(_){try{el.scrollIntoView(false)}catch(__){}}
  }
  function focus(el){if(!el)return;try{el.focus({preventScroll:true})}catch(_){el.focus()}scrollInto(el);}
  function closeTop(){
    const visible=[...document.querySelectorAll('.policy-modal,.guide-modal,.filter-panel,.settings-menu,.subtitle-menu,[role="dialog"]')].filter(el=>el.getClientRects().length && getComputedStyle(el).display!=='none' && !el.hidden);
    if(visible.length){const el=visible[visible.length-1];
      const close=el.querySelector('.modal-close,[aria-label="Close"],#filterClose,#guideSkip');
      if(close){close.click();return true;} el.hidden=true;return true;
    }
    return false;
  }
  function move(direction){
    const list=candidates(); if(!list.length)return;
    const current=document.activeElement;
    if(!list.includes(current)){focus(list.find(el=>el.matches('main a,main button,main [role="button"]'))||list[0]);return;}
    const a=current.getBoundingClientRect(), ax=a.left+a.width/2, ay=a.top+a.height/2;
    let best=null,bestScore=Infinity;
    for(const el of list){if(el===current)continue;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      const dx=x-ax,dy=y-ay;let primary,cross;
      if(direction==='left'){if(dx>=-2)continue;primary=-dx;cross=Math.abs(dy)}
      if(direction==='right'){if(dx<=2)continue;primary=dx;cross=Math.abs(dy)}
      if(direction==='up'){if(dy>=-2)continue;primary=-dy;cross=Math.abs(dx)}
      if(direction==='down'){if(dy<=2)continue;primary=dy;cross=Math.abs(dx)}
      const score=primary+cross*1.65+(cross>primary?cross*1.3:0);
      if(score<bestScore){bestScore=score;best=el;}
    }
    if(best){focus(best);return;}
    // In horizontal rows, wrap to the nearest item on the same row.
    const row=list.filter(el=>{const r=el.getBoundingClientRect();return Math.abs((r.top+r.height/2)-ay)<Math.max(50,a.height*.8)});
    if(direction==='left')focus(row[row.length-1]);else if(direction==='right')focus(row[0]);
  }
  document.addEventListener('keydown',function(e){
    const key=e.key;const code=e.keyCode;
    const dirs={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
    const dir=dirs[key]||({38:'up',40:'down',37:'left',39:'right'}[code]);
    if(dir){e.preventDefault();move(dir);return;}
    if(key==='Enter'||code===13){const el=document.activeElement;if(el&&el!==document.body){if(el.matches('a,button,[role="button"],[role="link"]')){e.preventDefault();el.click();}}return;}
    if(key==='Backspace'||key==='Escape'||key==='BrowserBack'||code===8||code===461||code===10009){
      if(e.target && /INPUT|TEXTAREA/.test(e.target.tagName) && key==='Backspace')return;
      if(closeTop()){e.preventDefault();return;}
      if(location.pathname.endsWith('/home.html')||location.pathname.endsWith('home.html')){if(isTV)e.preventDefault();return;}
      e.preventDefault();if(history.length>1)history.back();else location.href='home.html';
    }
  },{capture:true});
  function setTabStops(){document.querySelectorAll(interactive).forEach(el=>{if(!el.hasAttribute('tabindex') && !el.disabled)el.setAttribute('tabindex','0');});}
  setTabStops();
  const observer=new MutationObserver(()=>setTabStops());observer.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('load',()=>{setTabStops();if(isTV){const first=candidates().find(el=>el.matches('main a,main button,main [role="button"]'))||candidates()[0];if(first)focus(first);}});
  document.addEventListener('focusin',e=>{if(e.target.matches(interactive))scrollInto(e.target);});
})();
