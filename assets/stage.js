/* live axonometric drawing: network, cloud, pipelines, model */
(function(){
  var cv=document.getElementById('axo');if(!cv||!cv.getContext)return;
  var g=cv.getContext('2d'),stage=cv.closest('.stage'),steps=[].slice.call(document.querySelectorAll('.step'));
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var W=0,H=0,C={},mx=0,my=0,cmx=0,cmy=0,cam={w:0,f:0},T=0,last=0,vis=true,raf=0;
  function col(){var s=getComputedStyle(document.documentElement);['bg','ink','ink2','ink3','line2','accent','warn','plate'].forEach(function(k){C[k]=s.getPropertyValue('--'+k).trim()})}
  function size(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
  var cy,sy,cp,sp,S,OX,OY;
  function P(x,y,z){return [OX+(x*cy-y*sy)*S, OY+((x*sy+y*cy)*sp-z*cp)*S]}
  function path(a,close){g.beginPath();for(var i=0;i<a.length;i++){var q=P(a[i][0],a[i][1],a[i][2]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}if(close)g.closePath()}
  function line(a,c,w,al){g.globalAlpha=al*A;g.strokeStyle=c;g.lineWidth=w;path(a);g.stroke()}
  function face(a,f,s,fa,sa,w){path(a,true);g.globalAlpha=(fa==null?1:fa)*B;g.fillStyle=f;g.fill();if(s){g.globalAlpha=sa*A;g.strokeStyle=s;g.lineWidth=w||1;g.stroke()}}
  function dot(x,y,z,r,c,al){var q=P(x,y,z);g.globalAlpha=al*A;g.fillStyle=c;g.beginPath();g.arc(q[0],q[1],r*S/260,0,7);g.fill()}
  function ring(x,y,z,r,c,al){g.globalAlpha=al*A;g.strokeStyle=c;g.lineWidth=1.4;g.beginPath();for(var i=0;i<=32;i++){var q=P(x+Math.cos(i*Math.PI/16)*r,y+Math.sin(i*Math.PI/16)*r,z);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()}
  var A=1,B=1;
  function mix(a,b,t){return a+(b-a)*t}
  function ss(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
  function along(p,t){var L=0,i,s=[];for(i=1;i<p.length;i++){s[i]=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L+=s[i]}t*=L;for(i=1;i<p.length;i++){if(t<=s[i]||i===p.length-1){var k=s[i]?Math.min(1,t/s[i]):0;return [mix(p[i-1][0],p[i][0],k),mix(p[i-1][1],p[i][1],k)]}t-=s[i]}}

  function plate(z){
    var e=1.06,h=.045,a=[[-e,-e],[e,-e],[e,e],[-e,e]];
    face([[-e,e,z],[e,e,z],[e,e,z-h],[-e,e,z-h]],C.plate,C.ink,1,.55);
    face([[e,-e,z],[e,e,z],[e,e,z-h],[e,-e,z-h]],C.plate,C.ink,1,.55);
    face(a.map(function(p){return [p[0],p[1],z]}),C.bg,C.ink,.93,.75,1.1);
  }
  /* 1: network */
  var N=[[-.62,-.62],[0,-.62],[.62,-.62],[-.62,0],[0,0],[.62,0],[-.62,.62],[0,.62],[.62,.62]];
  var R=[[0,1,4,5,8],[2,1,4,3,6],[6,7,4,1,0],[8,7,4,3,0],[2,5,4,7,6]].map(function(r){return r.map(function(i){return N[i]})});
  function network(z){
    var i,k;
    for(i=-9;i<=9;i++){line([[i/9,-1,z],[i/9,1,z]],C.line2,.6,.55);line([[-1,i/9,z],[1,i/9,z]],C.line2,.6,.55)}
    var w=.84,h=.13;
    function wall(a,b){face([[a[0],a[1],z],[b[0],b[1],z],[b[0],b[1],z+h],[a[0],a[1],z+h]],C.accent,C.accent,.09*A,.75,1.2)}
    wall([-w,-w],[w,-w]);wall([-w,-w],[-w,w]);
    [[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8]].forEach(function(e){line([[N[e[0]][0],N[e[0]][1],z],[N[e[1]][0],N[e[1]][1],z]],C.ink,1.3,.8)});
    N.forEach(function(n,j){box(n[0],n[1],z,j===4?.12:.075,j===4?.12:.075,j===4?.13:.07,0)});
    R.forEach(function(r,j){for(k=0;k<2;k++){var q=along(r,(T*.11+j*.2+k*.5)%1);dot(q[0],q[1],z+.02,3.4,C.accent,1)}});
    wall([w,-w],[w,w]);wall([-w,w],[w,w]);
    /* an intruder reaches the perimeter and is stopped */
    var c=(T/4.2)%1,side=Math.floor(T/4.2)%3,o=[-.35,.4,.1][side],d=mix(1.32,w+.02,ss(0,.45,c)),x=side%2?o:d,y=side%2?d:o;
    if(c<.75)dot(x,y,z+.05,4.2,C.warn,c<.5?1:1-ss(.5,.75,c));
    if(c>.42&&c<.9){var t=(c-.42)/.48;ring(x,y,z+.02,.05+t*.24,C.warn,1-t)}
  }
  function box(x,y,z,a,b,h,rack){
    face([[x-a,y+b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x-a,y+b,z+h]],C.plate,C.ink,1,.8);
    face([[x+a,y-b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x+a,y-b,z+h]],C.line2,C.ink,1,.8);
    face([[x-a,y-b,z+h],[x+a,y-b,z+h],[x+a,y+b,z+h],[x-a,y+b,z+h]],C.bg,C.ink,1,.9);
    if(rack)for(var q=.055;q<h-.02;q+=.055)line([[x-a,y+b,z+q],[x+a,y+b,z+q],[x+a,y-b,z+q]],C.ink,.6,.4);
  }
  /* 2: cloud, two regions that scale with load */
  function cloud(z){
    [[-.95,-.08],[.08,.95]].forEach(function(r){g.setLineDash([4,4]);line([[r[0],-.95,z],[r[1],-.95,z],[r[1],.95,z],[r[0],.95,z],[r[0],-.95,z]],C.accent,1.1,.8);g.setLineDash([])});
    var L=[],i,j;
    for(i=0;i<4;i++)for(j=0;j<5;j++){var x=[-.73,-.3,.3,.73][i],y=-.74+j*.37,n=Math.sin(i*2.7+j*1.9)*.5+.5,m=Math.sin(T*.55+i*1.3+j*.9)*.5+.5;L.push([x,y,.07+n*.2+m*m*.24,n*.6+m])}
    L.sort(function(a,b){return (a[0]*sy+a[1]*cy)-(b[0]*sy+b[1]*cy)});
    L.forEach(function(b){box(b[0],b[1],z,.135,.115,b[2],1);if(b[3]>1.05){face([[b[0]-.135,b[1]-.115,z+b[2]],[b[0]+.135,b[1]-.115,z+b[2]],[b[0]+.135,b[1]+.115,z+b[2]],[b[0]-.135,b[1]+.115,z+b[2]]],C.accent,null,Math.min(1,(b[3]-1.05)*2.4)*A)}});
  }
  /* 3: pipelines: many sources, one model, a report */
  var PL=[];(function(){for(var i=0;i<8;i++){var y=-.84+i*.24,m=(i<4?-.3:.3)+((i%4)-1.5)*.05,o=((i)-3.5)*.05;PL.push([[-.95,y],[-.6+Math.abs(i%4-1.5)*.06,y],[-.35,m],[-.02,m],[.2,o],[.46,o]])}})();
  function pipes(z){
    PL.forEach(function(p){line(p.map(function(q){return [q[0],q[1],z]}),C.line2,5*S/260,.55);line(p.map(function(q){return [q[0],q[1],z]}),C.ink,1.2,.85)});
    PL.forEach(function(p,i){box(-.95,p[0][1],z,.045,.06,.07,0);for(var k=0;k<3;k++){var q=along(p,(T*.13+i*.137+k/3)%1);dot(q[0],q[1],z+.012,3.1,C.accent,1)}});
    line([[.46,0,z],[.56,0,z],[.56,-.78,z]],C.ink,1.2,.85);line([[.56,0,z],[.56,.78,z]],C.ink,1.2,.85);
    for(var i=0;i<7;i++){var y=-.78+i*.26,h=.1+(.5+.5*Math.sin(T*.7+i*1.15))*.3;box(.76,y,z,.07,.085,h,0);if(i===3||i===5)face([[.69,y-.085,z+h],[.83,y-.085,z+h],[.83,y+.085,z+h],[.69,y+.085,z+h]],C.accent,null,A)}
  }
  /* 4: model: a market surface, the forecast, and a warning ahead of the fall */
  var PD=2.5;
  function hgt(x,r){var u=x+T*.09,c=((u/PD)%1+1)%1,drop=ss(.0,.62,c)*.36*(1-ss(.68,.78,c));
    return .13+(drop+.05*Math.sin(5.1*u+r*.5)+.028*Math.sin(12.7*u+r*1.1)+.014*Math.sin(29*u-r))*(1-r*.032)+.02*Math.sin(r*.8)}
  function model(z){
    var n=17,m=64,r,i,now=.3;
    for(r=n;r>=0;r--){
      var y=.86-r*.102,a=[],f=r===0;
      for(i=0;i<=m;i++){var x=-.95+1.9*i/m;a.push([x,y,z+Math.max(.01,hgt(x,r))])}
      face([[-.95,y,z]].concat(a,[[.95,y,z]]),C.bg,null,.9);
      if(!f)line(a,C.ink,.8,.2+.5*(1-r/n));
      else{
        var k=Math.round((now+.95)/1.9*m);
        face([[-.95,y,z]].concat(a.slice(0,k+1),[[a[k][0],y,z]]),C.accent,null,.12*A);
        line(a.slice(0,k+1),C.accent,2.4,1);
        g.setLineDash([5,5]);line(a.slice(k),C.accent,2,1);g.setLineDash([]);
        line([[a[k][0],y,z],[a[k][0],y,z+.62]],C.ink,1,.6);dot(a[k][0],y,a[k][2],4.6,C.accent,1);
      }
    }
    var u0=-.95+T*.09,q=Math.ceil(u0/PD-.6);
    for(i=q;i<q+2;i++){var px=(i+.6)*PD-T*.09;if(px>-.95&&px<.95){var h=hgt(px,0),e=Math.min(1,(px+.95)*6,(.95-px)*6);line([[px,.86,z+h],[px,.86,z+h+.2]],C.warn,1.6,e);dot(px,.86,z+h+.2,5,C.warn,e);ring(px,.86,z+h+.2,.05+.03*Math.sin(T*3),C.warn,.6*e)}}
  }
  var F=[network,cloud,pipes,model];
  function target(){
    var vh=innerHeight,mid=vh*(innerWidth<=900?.74:.5),f=0,w=0,c=steps.map(function(s){var r=s.getBoundingClientRect();return r.top+r.height/2});
    var from=stage.getBoundingClientRect().top+vh*.45;
    if(c[0]>=mid)w=Math.max(0,Math.min(1,1-(c[0]-mid)/Math.max(1,c[0]-from)));
    else{w=1;f=c.length-1;for(var i=0;i<c.length-1;i++)if(c[i+1]>mid){f=i+(mid-c[i])/(c[i+1]-c[i]);break}}
    w=ss(.35,1,w);var b=Math.floor(f);f=b+ss(.22,.78,f-b);
    steps.forEach(function(s,i){s.classList.toggle('on',w>.5&&Math.round(f)===i)});
    return {w:w,f:f};
  }
  function draw(){
    g.clearRect(0,0,W,H);
    var w=cam.w,f=cam.f,yaw=.70+cmx*.10-w*.10+f*.035*w,pit=.58+cmy*.05;
    cy=Math.cos(yaw);sy=Math.sin(yaw);cp=Math.cos(pit);sp=Math.sin(pit);
    var gap=mix(.56,.98,w),full=3*gap*cp+.4+3*sp,fit=Math.min(W/3.12,H/full*.94);
    S=mix(fit,Math.min(W/3.12,H/2.35),w);
    OX=W/2;OY=H/2+mix(1.5*gap+.12,f*gap+.12,w)*cp*S;
    var zp=0;for(var i=0;i<4;i++){
      var up=Math.max(0,Math.min(1,i-f))*w,z=i*gap+up*.5,near=1-Math.min(1,Math.abs(i-f));A=mix(1,(i>f?.13:.2)+(i>f?.87:.8)*near,w);B=1-up;
      if(i)zp=(i-1)*gap+Math.max(0,Math.min(1,i-1-f))*w*.5;
      /* data rising between the layers */
      if(i){var c=[[-.95,.95],[.95,.95],[.95,-.95],[0,1],[1,0]];
        for(var k=0;k<c.length;k++){g.setLineDash(k<3?[]:[2,4]);line([[c[k][0],c[k][1],zp],[c[k][0],c[k][1],z]],C.ink,.9,.45);g.setLineDash([]);
          if(k>2){var t=(T*.3+k*.5+i*.3)%1;dot(c[k][0],c[k][1],mix(zp,z,t),3.2,C.accent,Math.sin(t*3.14))}}}
      plate(z);F[i](z);
    }
    g.globalAlpha=1;
  }
  function frame(n){
    raf=0;var d=Math.min(.05,(n-last)/1000||0);last=n;if(!still)T+=d;
    var t=target(),k=still?1:1-Math.pow(.0015,d);cam.w=mix(cam.w,t.w,k);cam.f=mix(cam.f,t.f,k);cmx=mix(cmx,mx,k*.6);cmy=mix(cmy,my,k*.6);
    draw();if(vis&&!still)raf=requestAnimationFrame(frame);
  }
  function kick(){if(!raf&&vis)raf=requestAnimationFrame(frame)}
  T=9;col();size();
  addEventListener('resize',function(){size();kick()});
  if(still)addEventListener('scroll',kick,{passive:true});
  if(matchMedia('(hover:hover)').matches&&!still)addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
  new MutationObserver(function(){col();kick()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',function(){col();kick()});
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;last=performance.now();kick()}).observe(cv);
  kick();
})();
