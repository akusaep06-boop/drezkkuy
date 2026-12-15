(function(){
  var logo=document.getElementById('logo'),d=document.getElementById('detail');
  logo.addEventListener('click',function(){var o=d.classList.toggle('open');logo.setAttribute('aria-expanded',o)});
  var n=1;try{n=(parseInt(localStorage.getItem('dp_views'),10)||0)+1;localStorage.setItem('dp_views',n)}catch(e){}
  document.getElementById('views').textContent=n.toLocaleString('id-ID');
  var au=document.getElementById('au'),fill=document.getElementById('fill'),cur=document.getElementById('cur'),dur=document.getElementById('dur'),ic=document.getElementById('ic'),pp=document.getElementById('pp');
  function fmt(t){t=Math.floor(t||0);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
  function icon(p){ic.setAttribute('d',p?'M6 5h4v14H6zM14 5h4v14h-4z':'M8 5v14l11-7z');pp.setAttribute('aria-label',p?'Jeda':'Putar')}
  au.addEventListener('loadedmetadata',function(){dur.textContent=fmt(au.duration)});
  au.addEventListener('timeupdate',function(){cur.textContent=fmt(au.currentTime);fill.style.width=(au.duration?au.currentTime/au.duration*100:0)+'%'});
  var TV=0.35,fv=0;au.volume=0;
  function fadeIn(){clearInterval(fv);au.volume=0;var v=0;fv=setInterval(function(){v=Math.min(TV,v+TV/40);au.volume=v;if(v>=TV)clearInterval(fv)},100)}
  au.addEventListener('play',function(){icon(true);fadeIn()});
  au.addEventListener('pause',function(){icon(false)});
  pp.addEventListener('click',function(){if(au.paused){au.play().catch(function(){})}else{au.pause()}});
})();

(function(){
  var sp=document.getElementById('splash'),b=document.getElementById('spbtn'),au=document.getElementById('au'),inner=document.getElementById('spin'),fill=document.getElementById('spfill'),pct=document.getElementById('sppct'),done=false;
  var src=document.querySelector('#logo img');if(src)document.getElementById('splogo').src=src.src;
    var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var t0=0,DELAY=rm?0:700,DUR=rm?250:2200;
  function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
  function tick(now){
    if(done)return;if(!t0)t0=now;
    var x=Math.max(0,Math.min(1,(now-t0-DELAY)/DUR)),v=Math.round(ease(x)*100);
    fill.style.width=v+'%';pct.textContent=v;
    if(x<1)requestAnimationFrame(tick);
    else setTimeout(function(){sp.classList.add('ready');inner.classList.add('ready');try{b.focus({preventScroll:true})}catch(e){}},rm?0:200)
  }
  requestAnimationFrame(tick);
  function arm(){
    var ev=['pointerdown','touchstart','keydown'];
    function once(){ev.forEach(function(e){document.removeEventListener(e,once,true)});au.play().catch(function(){})}
    ev.forEach(function(e){document.addEventListener(e,once,true)});
  }
  function go(){
    if(done)return;done=true;
    sp.classList.add('out');document.body.classList.remove('pre');
    au.play().catch(arm);
    setTimeout(function(){sp.style.display='none'},1400);
  }
  sp.addEventListener('click',go);
})();
