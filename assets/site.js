(function(){
  var root=document.documentElement,D=document.body.dataset;
  /* typed hero line */
  var typed=document.getElementById('typed'),phrases=[];
  try{phrases=JSON.parse(typed.dataset.phrases)}catch(e){}
  var ti=0,ci=0,del=false;
  function tick(){
    if(!typed||!phrases.length)return;var w=phrases[ti];
    if(!del){typed.textContent=w.slice(0,++ci);if(ci===w.length){del=true;setTimeout(tick,1700)}else setTimeout(tick,55)}
    else{typed.textContent=w.slice(0,--ci);if(!ci){del=false;ti=(ti+1)%phrases.length;setTimeout(tick,260)}else setTimeout(tick,26)}
  }
  if(typed){
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){typed.textContent=phrases[0]||''}else setTimeout(tick,400);
  }

  /* screenshots: remove the ones that fail to load */
  function track(host){
    var imgs=host.querySelectorAll('img[data-shot]'),left=imgs.length;
    if(!left)return;
    imgs.forEach(function(img){
      function fail(){img.remove();left--;host.style.setProperty('--n',left||1)}
      img.addEventListener('error',fail);
      if(img.complete&&img.naturalWidth===0)fail();
    });
  }
  document.querySelectorAll('.shots:not([data-manifest])').forEach(track);
  var mh=document.querySelectorAll('.shots[data-manifest]');
  if(mh.length){
    fetch('/assets/shots/manifest.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}).then(function(m){
      mh.forEach(function(h){
        var list=((m&&m[h.dataset.manifest])||[]).slice(0,3);
        h.style.setProperty('--n',list.length||1);
        list.forEach(function(f){
          var i=document.createElement('img');i.src='/assets/shots/'+f;i.alt=h.dataset.app;i.loading='lazy';i.setAttribute('data-shot','');h.appendChild(i);
        });
        track(h);
      });
    });
  }

  /* theme toggle */
  var tt=document.querySelector('.tt');
  function curTheme(){return root.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}
  function labelTheme(){if(tt)tt.setAttribute('aria-label',curTheme()==='dark'?tt.dataset.light:tt.dataset.dark)}
  if(tt){tt.addEventListener('click',function(){var n=curTheme()==='dark'?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}labelTheme()});labelTheme()}

  /* language menu: close on outside click and Escape */
  var lm=document.querySelector('.lm');
  if(lm){
    document.addEventListener('click',function(e){if(lm.open&&!lm.contains(e.target))lm.open=false});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lm.open){lm.open=false;lm.querySelector('summary').focus()}});
  }

  /* open-source page: a project hidden by the filter opens from the index */
  document.querySelectorAll('.sheet a').forEach(function(a){a.addEventListener('click',function(){if(a.classList.contains('off'))document.querySelector('.filter button').click()})});

  /* open-source page filter */
  var fb=document.querySelectorAll('.filter button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    document.querySelectorAll('.app').forEach(function(a){a.hidden=!(b.dataset.f==='all'||a.dataset.cat===b.dataset.f)});
    document.querySelectorAll('.sheet a').forEach(function(a){a.classList.toggle('off',!(b.dataset.f==='all'||a.dataset.cat===b.dataset.f))});
  })});

  /* keep a linked project in place while the screenshots above it load */
  if(document.querySelector('.app')){
    var stop=0;
    var settle=function(){
      var el=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if(el&&Date.now()<stop&&Math.abs(el.getBoundingClientRect().top-76)>4)el.scrollIntoView({behavior:'instant',block:'start'});
    };
    var arm=function(ms){stop=Date.now()+ms;settle()};
    ['wheel','touchstart','pointerdown','keydown'].forEach(function(n){addEventListener(n,function(){stop=0},{passive:true})});
    if(window.ResizeObserver)new ResizeObserver(settle).observe(document.body);
    if(location.hash)arm(6000);
    addEventListener('load',settle);
    addEventListener('hashchange',function(){setTimeout(function(){arm(4000)},700)});
  }

  /* pip, npm or cargo */
  document.querySelectorAll('.pk button').forEach(function(b){b.addEventListener('click',function(){
    b.parentElement.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    b.closest('.in').querySelector('code').textContent=b.dataset.c;
  })});

  /* copy */
  document.querySelectorAll('.cmd button').forEach(function(b){b.addEventListener('click',function(){
    var t=b.parentElement.querySelector('code').textContent;
    if(navigator.clipboard)navigator.clipboard.writeText(t);
    var o=b.textContent;b.textContent=b.dataset.copied;setTimeout(function(){b.textContent=o},1400);
  })});
})();
