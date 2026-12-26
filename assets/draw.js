/* one live line drawing per project */
(function(){
  var list=[].slice.call(document.querySelectorAll('canvas[data-d]'));if(!list.length)return;
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches,C={},g,S,X,Y,LW,T=0,PI=Math.PI;
  function col(){var s=getComputedStyle(document.documentElement);['bg','ink','ink3','line2','accent','warn','plate'].forEach(function(k){C[k]=s.getPropertyValue('--'+k).trim()})}
  function mix(a,b,t){return a+(b-a)*t}
  function cl(x){return Math.max(0,Math.min(1,x))}
  function ss(a,b,x){x=cl((x-a)/(b-a));return x*x*(3-2*x)}
  function rnd(n){var x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)}
  function path(p,c){g.beginPath();p.forEach(function(q,i){g[i?'lineTo':'moveTo'](X+q[0]*S,Y+q[1]*S)});if(c)g.closePath()}
  function L(p,c,w,a,d){g.globalAlpha=a==null?1:a;g.strokeStyle=c;g.lineWidth=(w||1)*LW;if(d)g.setLineDash([4*LW,4*LW]);path(p);g.stroke();if(d)g.setLineDash([])}
  function Fi(p,f,s,fa,sa){path(p,1);g.globalAlpha=fa==null?1:fa;g.fillStyle=f;g.fill();if(s){g.globalAlpha=sa==null?1:sa;g.strokeStyle=s;g.lineWidth=LW;g.stroke()}}
  function O(x,y,r,f,s,a,w){g.globalAlpha=a==null?1:a;g.beginPath();g.arc(X+x*S,Y+y*S,Math.max(0,r)*S,0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=(w||1)*LW;g.stroke()}}
  function I(x,y,z){return [(x-y)*.866,(x+y)*.5-z]}
  function is(p){return p.map(function(q){return I(q[0],q[1],q[2])})}
  function box(x,y,z,a,b,h,top,al){al=al==null?1:al;
    Fi(is([[x-a,y+b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x-a,y+b,z+h]]),C.plate,C.ink,al,al);
    Fi(is([[x+a,y-b,z],[x+a,y+b,z],[x+a,y+b,z+h],[x+a,y-b,z+h]]),C.line2,C.ink,al,al);
    Fi(is([[x-a,y-b,z+h],[x+a,y-b,z+h],[x+a,y+b,z+h],[x-a,y+b,z+h]]),top||C.bg,C.ink,al,al)}
  function on(p,t){var i,s=[],n=0;for(i=1;i<p.length;i++){s[i]=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);n+=s[i]}t*=n;for(i=1;i<p.length;i++){if(t<=s[i]||i===p.length-1){var k=s[i]?cl(t/s[i]):0;return [mix(p[i-1][0],p[i][0],k),mix(p[i-1][1],p[i][1],k)]}t-=s[i]}}
  var D={};

  /* isnady: a report passes down its narrators; one link is weak */
  var gen=[1,1,3,5,7],nd=gen.map(function(n,r){var a=[];for(var i=0;i<n;i++)a.push([(i-(n-1)/2)*(n>1?.46-r*.012:0),-.82+r*.41]);return a});
  var par=[[],[0],[0,0,0],[0,0,1,2,2],[0,1,1,2,3,3,4]];
  D.isnady=function(){
    var r,i;for(r=1;r<5;r++)nd[r].forEach(function(p,i){var q=nd[r-1][par[r][i]],bad=(r===3&&i===3)||(r===4&&i===4)||(r===4&&i===5);L([q,p],bad?C.warn:C.ink,1.1,bad?.9:.6,bad)});
    var k=Math.floor(T/3.4)%4,e=[0,2,6,3][k],ch=[nd[4][e]],b=e;for(r=4;r>0;r--){b=par[r][b];ch.unshift(nd[r-1][b])}
    var t=(T%3.4)/3.4,h=cl(t*1.5),pt=[],m;for(m=0;m<=40;m++)if(m/40<=h)pt.push(on(ch,m/40));if(pt.length>1)L(pt,C.accent,2.6,1-ss(.88,1,t));
    for(r=0;r<5;r++)nd[r].forEach(function(p,i){var bad=r===3&&i===3;O(p[0],p[1],r?.058:.085,r?(bad?C.warn:C.bg):C.ink,bad?C.warn:C.ink,1,1.2)});
    var q=on(ch,h);O(q[0],q[1],.036,C.accent,null,1-ss(.88,1,t));
  };
  /* dictz: a drawer of cards, one is pulled up */
  D.dictz=function(){
    var n=17,c=(Math.sin(T*.42)*.5+.5)*(n-1),i,j;S*=.8;Y+=.5*S;X-=.02*S;
    Fi(is([[-1,-.62,0],[1,-.62,0],[1,.62,0],[-1,.62,0]]),C.plate,C.ink,1,.8);
    for(i=0;i<n;i++){var x=-.9+i*.1125,d=i-c,u=Math.exp(-d*d*1.1)*.42,hot=Math.abs(d)<.6;
      Fi(is([[x,-.52,u],[x,.52,u],[x,.52,u+.62],[x,.52-.3-((i*3)%5)*.12,u+.62],[x,.5-.3-((i*3)%5)*.12,u+.68],[x,.24-.3-((i*3)%5)*.12,u+.68],[x,.22-.3-((i*3)%5)*.12,u+.62],[x,-.52,u+.62]]),C.bg,hot?C.accent:C.ink,1,1);
      for(j=0;j<4;j++)L(is([[x,.42,u+.5-j*.1],[x,.42-(j?.45+rnd(i*7+j)*.35:.3),u+.5-j*.1]]),j||!hot?C.ink3:C.accent,j?1:2.2,.8)}
    box(1.0,0,0,.03,.62,.3);
  };
  /* qubitz: H and two CNOTs; the bars are the true probabilities */
  var ST=[[1,0,0,0,0,0,0,0],[.5,0,0,0,.5,0,0,0],[.5,0,0,0,0,0,.5,0],[.5,0,0,0,0,0,0,.5]];
  D.qubitz=function(){
    var t=(T%7)/7,x0=-1.45,x1=.42,s=mix(x0,x1,cl(t*1.45)),i,yy=[-.55,0,.55],gx=[-1.05,-.5,.05];
    yy.forEach(function(y){L([[x0,y],[x1,y]],C.ink,1.2,.8)});
    L([[s,-.85],[s,.85]],C.accent,1.4,.8);
    function lit(k){return s>gx[k]?C.accent:C.ink}
    Fi([[-1.21,-.71],[-.89,-.71],[-.89,-.39],[-1.21,-.39]],C.bg,lit(0));
    g.globalAlpha=1;g.fillStyle=lit(0);g.font='500 '+.21*S+'px Geist,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('H',X-1.05*S,Y-.54*S);
    [[1,0,1],[2,1,2]].forEach(function(c){var x=gx[c[0]],k=lit(c[0]);L([[x,yy[c[1]]],[x,yy[c[2]]+.12]],k,1.4);O(x,yy[c[1]],.05,k);O(x,yy[c[2]],.12,C.bg,k,1,1.4);L([[x-.12,yy[c[2]]],[x+.12,yy[c[2]]]],k,1.4);L([[x,yy[c[2]]-.12],[x,yy[c[2]]+.12]],k,1.4)});
    yy.forEach(function(y){O(s,y,.035,C.accent)});
    var a=[0,1,2].map(function(k){return ss(gx[k]-.02,gx[k]+.2,s)});
    for(i=0;i<8;i++){var p=mix(mix(mix(ST[0][i],ST[1][i],a[0]),ST[2][i],a[1]),ST[3][i],a[2]),y=-.77+i*.2;
      L([[.72,y+.11],[1.52,y+.11]],C.line2,1);Fi([[.72,y],[.72+.012+p*.78,y],[.72+.012+p*.78,y+.11],[.72,y+.11]],p>.02?C.accent:C.ink3)}
    L([[.72,-.85],[.72,.8]],C.ink,1.2);
  };
  /* neurz: activation moves through the layers */
  var NL=[4,7,7,5,2].map(function(n,l){var a=[];for(var i=0;i<n;i++)a.push([-1.35+l*.675,(i-(n-1)/2)*.27]);return a});
  D.neurz=function(){
    var f=(T*.55)%1.35*5-1,l,run=Math.floor(T*.55/1.35);
    function act(l,i){return Math.exp(-Math.pow(l-f,2)*1.6)*(rnd(l*13+i*5+run)>.42?1:.15)}
    for(l=1;l<5;l++)NL[l].forEach(function(p,i){NL[l-1].forEach(function(q,j){var w=rnd(l*31+i*7+j*3);L([q,p],C.ink,.8,.08+w*.16);var a=act(l-1,j)*ss(.45,.9,w);if(a>.05)L([q,p],C.accent,1.6,a*.8)})});
    NL.forEach(function(r,l){r.forEach(function(p,i){O(p[0],p[1],.072,C.bg,C.ink,1,1.2);var a=act(l,i);O(p[0],p[1],.072,C.accent,null,a);})});
  };
  /* mindz: attention from one token to the others */
  D.mindz=function(){
    var n=9,f=T*.6,a=Math.floor(f)%n,b=(a+1)%n,m=ss(.6,1,f%1),i,w=[.11,.16,.09,.18,.12,.07,.15,.1,.13],x=[],c=-1.42;
    w.forEach(function(q,i){x[i]=c+q;c+=q*2+.0925});
    function arc(s,k){for(var j=0;j<n;j++){if(j===s)continue;var v=Math.pow(rnd(s*11+j*3+1),2.2),h=.25+Math.abs(x[j]-x[s])*.46,p=[];for(i=0;i<=30;i++){var u=i/30;p.push([mix(x[s],x[j],u),.46-Math.sin(u*PI)*h])}L(p,v>.3?C.accent:C.ink,.8+v*4,(.18+v*.8)*k)}}
    arc(a,1-m);arc(b,m);
    x.forEach(function(q,i){var on=(i===a?1-m:0)+(i===b?m:0),r=[[q-w[i],.5],[q+w[i],.5],[q+w[i],.68],[q-w[i],.68]];Fi(r,C.bg,C.ink);if(on)Fi(r,C.accent,null,on)});
  };
  /* torquez: one cylinder through the four strokes, the rev counter following it */
  D.torquez=function(){
    var a=T*2.4,r=.2,l=.58,cx=-.62,cy=.5,i;
    var px=cx+Math.sin(a)*r,py=cy-Math.cos(a)*r,s=Math.cos(a)*r+Math.sqrt(l*l-Math.pow(Math.sin(a)*r,2)),pin=[cx,cy-s];
    var ph=(a%(4*PI))/(4*PI),crown=pin[1]-.11,burn=ph>.5&&ph<.64;
    Fi([[cx-.21,-.8],[cx+.21,-.8],[cx+.21,crown],[cx-.21,crown]],burn?C.accent:C.bg,null,burn?.9*(1-(ph-.5)/.14):1);
    L([[cx-.22,-.8],[cx-.22,.1]],C.ink,1.4);L([[cx+.22,-.8],[cx+.22,.1]],C.ink,1.4);L([[cx-.3,-.8],[cx+.3,-.8]],C.ink,1.4);
    var li=ph<.27?Math.sin(ph/.27*PI)*.06:0,le=ph>.73?Math.sin((ph-.73)/.27*PI)*.06:0;
    L([[cx-.1,-.98],[cx-.1,-.8+li]],C.ink,1.4);L([[cx-.16,-.8+li],[cx-.04,-.8+li]],C.ink,2.2);
    L([[cx+.1,-.98],[cx+.1,-.8+le]],C.ink,1.4);L([[cx+.04,-.8+le],[cx+.16,-.8+le]],C.ink,2.2);
    Fi([[cx-.21,crown],[cx+.21,crown],[cx+.21,crown+.22],[cx-.21,crown+.22]],C.plate,C.ink);
    L([[cx-.21,crown+.04],[cx+.21,crown+.04]],C.ink,.8,.6);L([[cx-.21,crown+.07],[cx+.21,crown+.07]],C.ink,.8,.6);
    L([pin,[px,py]],C.ink,3);O(pin[0],pin[1],.035,C.bg,C.ink);
    O(cx,cy,r+.07,null,C.ink,.35,1);O(px,py,.05,C.accent,C.ink);O(cx,cy,.04,C.bg,C.ink);
    var tx=.78,ty=.12,R=.66,v=.5+.38*Math.sin(T*.55)+.04*Math.sin(a);
    var arc=[];for(i=0;i<=40;i++){var q=PI*1.25-i/40*PI*1.5;arc.push([tx+Math.cos(q)*R,ty-Math.sin(q)*R])}L(arc,C.ink,1.2,.7);
    var red=[];for(i=32;i<=40;i++){var q2=PI*1.25-i/40*PI*1.5;red.push([tx+Math.cos(q2)*R,ty-Math.sin(q2)*R])}L(red,C.warn,3);
    for(i=0;i<=8;i++){var q3=PI*1.25-i/8*PI*1.5;L([[tx+Math.cos(q3)*(R-.04),ty-Math.sin(q3)*(R-.04)],[tx+Math.cos(q3)*(R-.13),ty-Math.sin(q3)*(R-.13)]],C.ink,1.2)}
    var n=PI*1.25-v*PI*1.5;L([[tx,ty],[tx+Math.cos(n)*(R-.1),ty-Math.sin(n)*(R-.1)]],C.accent,2.4);O(tx,ty,.045,C.accent);
  };
  /* SubAtomic: a collision inside a detector */
  D.subatomic=function(){
    var P=3.4,e=Math.floor(T/P),t=(T%P)/P,i,j;
    [.28,.5,.74,.96].forEach(function(r,i){O(0,0,r,null,C.ink,i%2?.7:.4,1);if(i===3)for(j=0;j<48;j++){var a=j*PI/24;L([[Math.cos(a)*.88,Math.sin(a)*.88],[Math.cos(a)*.96,Math.sin(a)*.96]],C.ink,.8,.45)}});
    L([[-1.6,0],[-.98,0]],C.ink,1,.5,1);L([[.98,0],[1.6,0]],C.ink,1,.5,1);
    if(t<.2){var u=t/.2;O(mix(-1.6,0,u*u),0,.035,C.accent);O(mix(1.6,0,u*u),0,.035,C.accent);return}
    var k=ss(.2,.5,t),f=1-ss(.82,1,t);
    O(0,0,.05+k*.16,null,C.accent,(1-k)*f,2);
    for(i=0;i<16;i++){var a=rnd(e*17+i)*2*PI,q=(rnd(e*5+i*3)-.5)*3.2,len=.45+rnd(e*7+i)*.5,p=[],mu=i===0;if(mu){q=.15;len=1.0}
      for(j=0;j<=24;j++){var r=j/24*len*k;p.push([Math.cos(a+q*r*r)*r,Math.sin(a+q*r*r)*r])}
      L(p,mu?C.warn:i%3?C.ink:C.accent,mu?2.4:1.3,f*(mu?1:.85));if(k===1||mu){var z=p[24];O(z[0],z[1],.022,mu?C.warn:C.accent,null,f)}}
  };
  /* BoardCraft Engine: a knight weighs every legal move */
  var KN=[[1,0],[2,2],[4,3],[5,5],[3,6],[1,5],[2,3],[4,2],[6,3],[5,1],[3,0],[1,1],[0,3],[2,4],[1,2],[3,1]];
  D['boardcraft-engine']=function(){
    var q=.235,i,j,P=2.2,k=Math.floor(T/P)%KN.length,t=(T%P)/P,a=KN[k],b=KN[(k+1)%KN.length];S*=.92;Y+=.12*S;
    function sq(x,y,z){return [(x-3.5)*q,(y-3.5)*q,z||0]}
    var e=4*q;Fi(is([[-e,e,0],[e,e,0],[e,e,-.07],[-e,e,-.07]]),C.plate,C.ink);Fi(is([[e,-e,0],[e,e,0],[e,e,-.07],[e,-e,-.07]]),C.line2,C.ink);
    for(i=0;i<8;i++)for(j=0;j<8;j++){var x=(i-4)*q,y=(j-4)*q;Fi(is([[x,y,0],[x+q,y,0],[x+q,y+q,0],[x,y+q,0]]),(i+j)%2?C.line2:C.bg,C.ink,1,.35)}
    var h=ss(.55,.9,t);
    function hop(a,b,n){var p=[];for(var i=0;i<=n*24;i++){var u=i/24,z=Math.sin(u*PI)*.42;p.push(sq(mix(a[0],b[0],u),mix(a[1],b[1],u),z))}return is(p)}
    [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(function(d,i){var c=[a[0]+d[0],a[1]+d[1]];if(c[0]<0||c[1]<0||c[0]>7||c[1]>7)return;var best=c[0]===b[0]&&c[1]===b[1],s=cl(t*4-i*.08);if(s<=0)return;L(hop(a,c,s),best&&t>.4?C.accent:C.ink,best&&t>.4?2.4:1,best?1:.5*(1-ss(.5,.7,t)))});
    var u=[mix(a[0],b[0],h),mix(a[1],b[1],h)],z=Math.sin(h*PI)*.42,s=sq(u[0],u[1],z);box(s[0],s[1],z,.07,.07,.17,C.accent);
  };
  /* VenvStudio: packages settle into separate environments */
  D.venvstudio=function(){
    var P=6,t=(T%P)/P,rd=Math.floor(T/P)%4;S*=.82;Y+=.3*S;
    Fi(is([[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]]),C.bg,C.ink);
    [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(function(c,n){
      var a=.38,h=.62,x=c[0],y=c[1],act=n===rd,cc=act?C.accent:C.ink;
      L(is([[x-a,y-a,0],[x-a,y-a,h]]),cc,.8,.4);L(is([[x-a,y+a,0],[x-a,y-a,0],[x+a,y-a,0]]),cc,.8,.4);
      [[-.18,-.18,0],[.18,-.18,0],[-.18,.18,0],[.18,.18,0],[-.18,-.18,.2],[.18,-.18,.2]].forEach(function(p,i){if(n!==rd&&i>=3+n%3+1)return;var d=0,al=1;if(act){var u=ss(i*.11,i*.11+.16,t);d=(1-u)*.8;al=cl(u*3)*(1-ss(.94,1,t)*.0)}if(al>.02)box(x+p[0],y+p[1],p[2]+d,.14,.14,.17,(i+n)%4===0?C.accent:C.bg,al)});
      Fi(is([[x-a,y+a,0],[x+a,y+a,0],[x+a,y+a,h],[x-a,y+a,h]]),cc,cc,.05,.9);Fi(is([[x+a,y-a,0],[x+a,y+a,0],[x+a,y+a,h],[x+a,y-a,h]]),cc,cc,.05,.9);L(is([[x-a,y+a,h],[x-a,y-a,h],[x+a,y-a,h]]),cc,1,.9);
    });
  };
  /* kontainy: containers are stacked and set down */
  D.kontainy=function(){
    var P=5,t=(T%P)/P,i;S*=.74;Y+=.42*S;
    Fi(is([[-1.05,-.8,0],[1.05,-.8,0],[1.05,.8,0],[-1.05,.8,0]]),C.bg,C.ink);
    function ct(x,y,z,c){box(x,y,z,.46,.2,.32,c);for(var k=1;k<9;k++)L(is([[x-.46+k*.102,y+.2,z+.04],[x-.46+k*.102,y+.2,z+.28]]),C.ink,.8,.55);L(is([[x+.46,y,z+.02],[x+.46,y,z+.3]]),C.ink,1,.7)}
    var up=t<.45?1-ss(.05,.45,t):ss(.72,1,t),z=.64+up*.42;
    [[-.5,-.5],[.5,-.5],[-.5,0],[.5,0],[-.5,.5],[.5,.5]].forEach(function(c,i){ct(c[0],c[1],0,i===3?C.accent:0);if(i<3||i===3)ct(c[0],c[1],.32,i===1?C.accent:0);
      if(i===2){L(is([[c[0],0,z+.6],[c[0],0,2.2]]),C.ink,1.2);[[-.46,-.2],[.46,-.2],[-.46,.2],[.46,.2]].forEach(function(q){L(is([[c[0]+q[0],q[1],z+.32],[c[0],0,z+.6]]),C.ink,.9,.8)});ct(c[0],c[1],z,C.accent)}});
  };
  /* yandexdisk: files move both ways */
  D.yandexdisk=function(){
    var i,k;Y+=.06*S;
    function el(x,y,r,f,s){var p=[];for(var a=0;a<=40;a++)p.push([x+Math.cos(a*PI/20)*r,y+Math.sin(a*PI/20)*r*.42]);Fi(p,f,s)}
    for(i=0;i<4;i++){var y=.55-i*.3;var p=[];for(k=0;k<=20;k++)p.push([-.98+Math.cos(k*PI/20)*.52,y+Math.sin(k*PI/20)*.218]);p=p.concat(p.slice().reverse().map(function(q){return [q[0],q[1]-.17]}));Fi(p,C.plate,C.ink);el(-.98,y-.17,.52,C.bg,C.ink);var a=T*1.2+i*1.7;O(-.98+Math.cos(a)*.38,y-.17+Math.sin(a)*.16,.03,C.accent)}
    Fi([[.5,-.62],[1.5,-.62],[1.5,.2],[.5,.2]],C.bg,C.ink);Fi([[.36,.36],[1.58,.36],[1.5,.2],[.5,.2]],C.plate,C.ink);
    for(i=0;i<4;i++){var v=((T*.16+i/4)%1);L([[.62,-.45+i*.17],[1.38,-.45+i*.17]],C.line2,4);L([[.62,-.45+i*.17],[.62+.76*ss(0,.8,v),-.45+i*.17]],C.accent,4)}
    [1,-1].forEach(function(d){var p=[];for(k=0;k<=30;k++){var u=k/30;p.push([mix(-.44,.48,u),-.2+(d<0?.18:0)-d*Math.sin(u*PI)*.3])}L(p,C.ink,1,.6,1);for(k=0;k<3;k++){var t=(T*.28+k/3)%1,q=on(p,d>0?t:1-t);Fi([[q[0]-.04,q[1]-.05],[q[0]+.04,q[1]-.05],[q[0]+.04,q[1]+.05],[q[0]-.04,q[1]+.05]],d>0?C.accent:C.bg,C.ink)}});
  };
  /* CosmicStudio: a star crosses the Hertzsprung-Russell diagram */
  var TR=[[.12,.22],[.16,.12],[.3,.06],[.62,-.18],[1.0,-.62],[.5,-.5],[.95,-.74],[.2,-.78],[-.75,-.66],[-1.02,-.1],[-.85,.45],[-.45,.7]];
  function cr(t){t=cl(t)*(TR.length-1);var i=Math.min(TR.length-2,Math.floor(t)),u=t-i,p=[TR[Math.max(0,i-1)],TR[i],TR[i+1],TR[Math.min(TR.length-1,i+2)]];return [0,1].map(function(k){var a=p[0][k],b=p[1][k],c=p[2][k],d=p[3][k];return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)})}
  D.cosmicstudio=function(){
    var i,t=cl((T%12)/10.5);L([[-1.4,-.95],[-1.4,.9],[1.45,.9]],C.ink,1.2,.8);
    for(i=0;i<150;i++){var u=rnd(i),x,y;if(i<110){x=-1.2+u*2.4;y=-.72+u*1.42+Math.sin(u*6)*.05+(rnd(i+400)-.5)*.16}else if(i<135){x=.55+u*.7;y=-.45-rnd(i+90)*.35}else{x=-.95+u*.7;y=.52+u*.2+(rnd(i+70)-.5)*.1}O(x,y,.009+rnd(i+9)*.012,C.ink,null,.45)}
    var p=[];for(i=0;i<=120;i++)p.push(cr(i/120));L(p,C.ink,1,.5,1);var n=Math.floor(t*120);if(n>1)L(p.slice(0,n+1),C.accent,2);
    var q=cr(t),red=ss(.2,.95,q[0]),r=.05+ss(.2,-.75,q[1])*.13*(0.4+red);r=q[1]>.35?.028:r;
    O(q[0],q[1],r*1.7+.012*Math.sin(T*4),red>.45?C.warn:C.accent,null,.16);O(q[0],q[1],r,red>.45?C.warn:C.accent);
  };
  /* DarkFlow: matter falls into a web of halos, linked as a graph */
  var HL=[[-.95,-.4],[-.25,.18],[.5,-.38],[1.12,.32],[-.8,.62],[.25,.72]],FL=[[0,1],[1,2],[2,3],[1,4],[1,5],[5,3]],PT=[],ED=[];
  (function(){for(var i=0;i<330;i++){var h,x,y;if(i<210){h=HL[i%6];var r=Math.pow(rnd(i+2),1.8)*.3,a=rnd(i+50)*2*PI;x=h[0]+Math.cos(a)*r;y=h[1]+Math.sin(a)*r;PT.push([rnd(i*3)*3.1-1.55,rnd(i*3+1)*1.9-.95,x,y,i%6,r])}else{var f=FL[i%6],u=rnd(i+8);PT.push([rnd(i*3)*3.1-1.55,rnd(i*3+1)*1.9-.95,mix(HL[f[0]][0],HL[f[1]][0],u)+(rnd(i)-.5)*.09,mix(HL[f[0]][1],HL[f[1]][1],u)+(rnd(i+7)-.5)*.09,-1,0])}}
    for(i=0;i<PT.length;i++)for(var j=i+1;j<PT.length;j++){var d=Math.hypot(PT[i][2]-PT[j][2],PT[i][3]-PT[j][3]);if(d<.085&&d>.03&&(i+j)%3===0)ED.push([i,j])}})();
  D.darkflow=function(){
    var P=11,t=(T%P)/P,k=ss(.04,.62,t)*(1-ss(.93,1,t)),q=PT.map(function(p){var x=p[2],y=p[3];if(p[4]>=0&&p[5]>0){var h=HL[p[4]],w=T*.12/(p[5]+.08),c=Math.cos(w),s=Math.sin(w),dx=x-h[0],dy=y-h[1];x=h[0]+dx*c-dy*s;y=h[1]+dx*s+dy*c}return [mix(p[0],x,k),mix(p[1],y,k)]});
    var a=ss(.7,1,k);if(a>0)ED.forEach(function(e){var u=q[e[0]],v=q[e[1]];if(Math.hypot(u[0]-v[0],u[1]-v[1])<.2)L([u,v],C.accent,.8,a*.5)});
    q.forEach(function(p,i){O(p[0],p[1],.0115,PT[i][4]>=0&&PT[i][5]<.06?C.accent:C.ink,null,.8)});
  };
  /* 404: the path ends */
  D.broken=function(){
    S*=.86;Y+=.1*S;
    function pl(x0,x1){Fi(is([[x0,.42,0],[x1,.42,0],[x1,.42,-.07],[x0,.42,-.07]]),C.plate,C.ink);Fi(is([[x1,-.42,0],[x1,.42,0],[x1,.42,-.07],[x1,-.42,-.07]]),C.line2,C.ink);Fi(is([[x0,-.42,0],[x1,-.42,0],[x1,.42,0],[x0,.42,0]]),C.bg,C.ink);[-.2,0,.2].forEach(function(y){L(is([[x0,y,0],[x1,y,0]]),C.ink,1.3)})}
    pl(-1.5,-.22);pl(.42,1.5);[-.2,0,.2].forEach(function(y){L(is([[-.22,y,0],[.42,y,0]]),C.warn,1.2,.7,1)});
    box(-1.3,0,0,.1,.32,.22);box(1.3,0,0,.1,.32,.22);
    [-.2,0,.2].forEach(function(y,j){for(var k=0;k<2;k++){var t=(T*.24+j*.21+k*.5)%1,x=mix(-1.18,-.2,cl(t/.62)),f=cl((t-.62)/.38),p=I(x+f*.22,y,.03-f*f*1.5);O(p[0],p[1],.034,f>0?C.warn:C.accent,null,1-f)}});
  };

  var items=list.map(function(c){return {c:c,g:c.getContext('2d'),d:c.dataset.d,vis:false,o:rnd(c.dataset.d.length*3+c.dataset.d.charCodeAt(0))*2}});
  function size(){items.forEach(function(o){var r=o.c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;o.w=r.width;o.h=r.height;var w=Math.round(r.width*d),h=Math.round(r.height*d);if(o.c.width!==w||o.c.height!==h){o.c.width=w;o.c.height=h}o.k=d})}
  var clock=5.2,last=0,raf=0;
  function paint(o){if(!o.w||!D[o.d])return;g=o.g;g.setTransform(o.k,0,0,o.k,0,0);g.clearRect(0,0,o.w,o.h);g.lineJoin='round';S=Math.min(o.w/3.3,o.h/2.12);X=o.w/2;Y=o.h/2;LW=Math.max(.55,Math.min(1.25,S/190));T=clock+o.o;D[o.d]();g.globalAlpha=1}
  function frame(n){raf=0;var d=Math.min(.05,(n-last)/1000||0);last=n;if(!still)clock+=d;var any=false;items.forEach(function(o){if(o.vis){any=true;paint(o)}});if(any&&!still)raf=requestAnimationFrame(frame)}
  function kick(){if(!raf)raf=requestAnimationFrame(frame)}
  col();size();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){items.forEach(function(o){if(o.c===e.target)o.vis=e.isIntersecting})});size();kick()},{rootMargin:'80px'});
  items.forEach(function(o){io.observe(o.c)});
  addEventListener('resize',function(){size();kick()});
  if(window.ResizeObserver){var ro=new ResizeObserver(function(){size();kick()});items.forEach(function(o){ro.observe(o.c)})}
  new MutationObserver(function(){col();kick()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
