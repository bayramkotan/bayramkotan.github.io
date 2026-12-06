(function(){
  var body=document.body,saved=null;
  try{saved=localStorage.getItem('lang')}catch(e){}
  var lang=saved||((navigator.language||'').toLowerCase().indexOf('tr')===0?'tr':'en');
  var phrases={en:['a Data and Cloud Architect','an app developer','an open-source developer','a machine learning researcher'],
               tr:['Veri ve Bulut Mimarı','uygulama geliştirici','açık kaynak geliştirici','makine öğrenmesi araştırmacısı']};
  var ti=0,ci=0,del=false,tm=null,typed=document.getElementById('typed');
  function tick(){
    if(!typed)return;var w=phrases[lang][ti];
    if(!del){typed.textContent=w.slice(0,++ci);if(ci===w.length){del=true;tm=setTimeout(tick,1700)}else tm=setTimeout(tick,55)}
    else{typed.textContent=w.slice(0,--ci);if(!ci){del=false;ti=(ti+1)%phrases[lang].length;tm=setTimeout(tick,260)}else tm=setTimeout(tick,26)}
  }
  function setLang(l){
    lang=l;body.className=l;document.documentElement.lang=l;
    try{localStorage.setItem('lang',l)}catch(e){}
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});
    if(typed){clearTimeout(tm);typed.textContent='';ti=0;ci=0;del=false;tm=setTimeout(tick,300)}
  }
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});
  setLang(lang);

  /* shots that fail to load */
  document.querySelectorAll('img[data-shot]').forEach(function(img){
    img.addEventListener('error',function(){
      var host=img.parentElement;
      if(host.classList.contains('shots')){
        if(!host.querySelector('.ghost')){
          var g=document.createElement('div');g.className='ghost';
          g.innerHTML='<i></i><b>'+(img.dataset.app||'')+'<small>'+(lang==='tr'?'Ekran görüntüsü yakında':'Screenshot coming soon')+'</small></b>';
          host.appendChild(g);
        }
      }
      img.remove();
    });
  });

  /* free page filter */
  var fb=document.querySelectorAll('.filter button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    document.querySelectorAll('.app').forEach(function(a){a.hidden=!(b.dataset.f==='all'||a.dataset.cat===b.dataset.f)});
  })});

  /* copy */
  document.querySelectorAll('.cmd button').forEach(function(b){b.addEventListener('click',function(){
    var t=b.parentElement.querySelector('code').textContent;
    if(navigator.clipboard)navigator.clipboard.writeText(t);
    var o=b.textContent;b.textContent=lang==='tr'?'Kopyalandı':'Copied';setTimeout(function(){b.textContent=o},1400);
  })});
})();
