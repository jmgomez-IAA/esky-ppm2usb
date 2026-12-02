(function(){
'use strict';
/* ---------- Simulador de trama PPM (ilustrativo) ---------- */
var NS='http://www.w3.org/2000/svg', FRAME=25000, PULSE=300;
var ranges=[[1000,2000],[1060,1900],[980,1870],[1060,1900]], names=['RY','RX','LY','LX'];
var lab=document.getElementById('lab'), svg=document.getElementById('ppm'), out=document.getElementById('out');
if(lab&&svg){
  var inputs=[].slice.call(lab.querySelectorAll('input'));
  function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e;}
  function draw(){
    var v=inputs.map(function(i){return +i.value;});
    var ch=v.concat([1500,1500]);               // 6 canales
    var W=900,H=190,x0=20,x1=880,hi=40,lo=150;
    var sx=function(us){return x0+us/FRAME*(x1-x0);};
    svg.textContent='';
    // rejilla cada 5 ms
    for(var t=0;t<=FRAME;t+=5000){svg.appendChild(el('line',{x1:sx(t),x2:sx(t),y1:20,y2:172,stroke:'#16233a'}));
      var tx=el('text',{x:sx(t),y:186,fill:'#6f7f9c','font-size':11,'text-anchor':'middle'});tx.textContent=(t/1000)+' ms';svg.appendChild(tx);}
    // trazado: nivel alto, pulsos bajos
    var edges=[0],pos=0; // inicio de pulso
    var starts=[0]; for(var i=0;i<ch.length;i++){pos+=ch[i];starts.push(pos);}
    var d='M'+sx(0)+' '+hi;
    starts.forEach(function(s){d+=' L'+sx(s)+' '+hi+' L'+sx(s)+' '+lo+' L'+sx(s+PULSE)+' '+lo+' L'+sx(s+PULSE)+' '+hi;});
    d+=' L'+sx(FRAME)+' '+hi;
    svg.appendChild(el('path',{d:d,fill:'none',stroke:'#f5c842','stroke-width':2,'stroke-linejoin':'round'}));
    // etiquetas de cada canal
    for(i=0;i<ch.length;i++){var mx=sx(starts[i]+ch[i]/2+PULSE/2);
      var lbl=el('text',{x:mx,y:100,fill:i<4?'#5fd4e8':'#6f7f9c','font-size':12,'text-anchor':'middle','font-family':'ui-monospace,monospace'});
      lbl.textContent=i<4?names[i]:'ch'+i;svg.appendChild(lbl);}
    var sync=el('text',{x:sx((starts[6]+PULSE+FRAME)/2),y:100,fill:'#6f7f9c','font-size':12,'text-anchor':'middle'});sync.textContent='pausa de sincronismo';svg.appendChild(sync);
    // salida
    out.textContent='';
    for(i=0;i<4;i++){
      var lo_=ranges[i][0],hi_=ranges[i][1],n=Math.round((v[i]-lo_)/(hi_-lo_)*255);
      var o=lab.querySelectorAll('output')[i];o.textContent=v[i]+' µs';
      var d1=document.createElement('div');d1.innerHTML=names[i]+' → <b>'+n+'</b><i><span style="width:'+(n/255*100)+'%"></span></i>';out.appendChild(d1);
    }
  }
  inputs.forEach(function(i){i.addEventListener('input',draw);});
  draw();
}

/* ---------- Galería de capturas ---------- */
var caps=[
 ['tek00001','14:20:08','sin anotar'],['tek00002','14:29:08','sin anotar'],['tek00003','14:29:24','sin anotar'],['tek00004','14:29:47','sin anotar'],
 ['tek00005','14:30:12','sin anotar'],['tek00006','14:30:36','sin anotar'],['tek00007','14:34:32','palanca derecha, X'],['tek00008','14:34:43','palanca derecha, X'],
 ['tek00009','14:35:37','sin anotar'],['tek00011','14:35:56','palanca derecha, Y'],['tek00012','14:36:55','palanca izquierda, X'],['tek00013','14:37:12','palanca izquierda, X']
];
var gal=document.getElementById('gal'),lb=document.getElementById('lb'),cur=0;
if(gal&&lb){
  caps.forEach(function(c,i){
    var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Ampliar '+c[0]+', '+c[2]);
    b.innerHTML='<img loading="lazy" width="640" height="480" src="assets/img/osc/'+c[0]+'-th.webp" alt="Captura de osciloscopio '+c[0]+' ('+c[2]+')"><span>'+c[0].replace('tek000','')+' · '+c[2]+'</span>';
    b.addEventListener('click',function(){open(i);});gal.appendChild(b);
  });
  var im=lb.querySelector('img'),cp=lb.querySelector('figcaption');
  function show(i){cur=(i+caps.length)%caps.length;var c=caps[cur];im.src='assets/img/osc/'+c[0]+'.webp';im.alt='Captura '+c[0]+', '+c[2];
    cp.textContent=c[0]+' · 23 Jun 2015 '+c[1]+' · '+c[2];}
  function open(i){show(i);lb.hidden=false;lb.querySelector('.x').focus();}
  function close(){lb.hidden=true;}
  lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=function(){show(cur-1);};lb.querySelector('.nx').onclick=function(){show(cur+1);};
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
}

/* ---------- Enlaces a las tareas del repo (si está en GitHub Pages) ---------- */
var m=location.hostname.match(/^([^.]+)\.github\.io$/),repo=location.pathname.split('/')[1];
if(m&&repo){[].forEach.call(document.querySelectorAll('.issue-link'),function(a){
  a.href='https://github.com/'+m[1]+'/'+repo+'/issues'+(a.dataset.issue?'':'');});}
})();
