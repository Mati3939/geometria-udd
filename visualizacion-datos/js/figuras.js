/* Figuras que se mueven para los apuntes de Visualización de Datos.
   Cada una se monta dentro de una tarjeta con VIZ.nombre(contenedor). */
(()=>{
const fmt=(v,d)=>{ const p=Math.pow(10,d==null?2:d); let r=Math.round(v*p)/p; if(Object.is(r,-0)) r=0; return String(r).replace('-','−').replace('.',','); };
function rng(seed){ let s=seed>>>0||1; return ()=>{ s^=s<<13; s>>>=0; s^=s>>17; s^=s<<5; s>>>=0; return s/4294967296; }; }
function normal(r){ let u=0,v=0; while(!u) u=r(); while(!v) v=r(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); }
function rect(Q,x0,y0,x1,y1,col,alpha,borde){ const c=Q.ctx; c.save(); c.fillStyle=colorVar(col); c.globalAlpha=alpha==null?.6:alpha; const X0=Q.X(x0),X1=Q.X(x1),Y0=Q.Y(y0),Y1=Q.Y(y1); c.fillRect(Math.min(X0,X1),Math.min(Y0,Y1),Math.abs(X1-X0),Math.abs(Y1-Y0)); if(borde){ c.globalAlpha=1; c.strokeStyle=colorVar(borde===true?col:borde); c.lineWidth=1; c.strokeRect(Math.min(X0,X1),Math.min(Y0,Y1),Math.abs(X1-X0),Math.abs(Y1-Y0)); } c.restore(); }
function linea(Q,x0,y0,x1,y1,col,g,dash){ const c=Q.ctx; c.save(); c.strokeStyle=colorVar(col); c.lineWidth=g||1; if(dash) c.setLineDash(dash); c.beginPath(); c.moveTo(Q.X(x0),Q.Y(y0)); c.lineTo(Q.X(x1),Q.Y(y1)); c.stroke(); c.restore(); }
function texto(Q,x,y,s,op){ op=op||{}; const c=Q.ctx; c.save(); c.fillStyle=colorVar(op.color||'--ink2'); c.font=(op.bold?'600 ':'')+(op.tam||12)+'px system-ui, sans-serif'; c.textAlign=op.align||'left'; c.fillText(s,Q.X(x)+(op.dx||0),Q.Y(y)+(op.dy||0)); c.restore(); }
function botones(c,ops,actual,f){ const bs=ops.map(([k,t])=>{ const b=el('button',{class:'btn'+(k===actual?' on':''),type:'button',onclick:()=>{ bs.forEach(x=>x.classList.toggle('on',x===b)); f(k); }},t); return b; }); c.append(el('div',{class:'controls'},...bs)); return bs; }
const figura=(c,tit)=>{ const f=el('div',{class:'figura'}); if(tit) f.append(el('p',{class:'figura-tit'},tit)); c.append(f); return f; };

/* Histograma de datos con dos grupos: con pocos bins se ve una sola montaña. */
function bins(c){
  const f=figura(c,'Histograma: cuántos bins'), r=rng(11), datos=[];
  for(let i=0;i<120;i++) datos.push(i<60?40+6*normal(r):62+6*normal(r));
  let k=4;
  const caja=el('div',{class:'plot'}); f.append(caja);
  const P=Plano(caja,{xMin:18,xMax:84,yMin:-2,yMax:30,alto:230});
  const msg=el('p',{class:'note'}); f.append(msg);
  controlValor(f,{label:'bins',min:2,max:40,paso:1,valor:k,unidad:'',onChange:v=>{ k=Math.round(v); P.redibujar(); }});
  P.dibujar(Q=>{ const a=20,b=82,w=(b-a)/k,cnt=Array(k).fill(0);
    datos.forEach(x=>{ let i=Math.floor((x-a)/w); i=Math.max(0,Math.min(k-1,i)); cnt[i]++; });
    const m=Math.max(...cnt), esc=26/m;
    cnt.forEach((n,i)=>rect(Q,a+i*w,0,a+(i+1)*w,n*esc,'--s1',.5,true));
    linea(Q,18,0,84,0,'--axis',1);
    msg.textContent=k<6?'Con tan pocos bins los dos grupos se funden en una sola montaña.':k>25?'Con demasiados bins aparece ruido: barras que suben y bajan sin significar nada.':'Aquí se ven los dos grupos: la distribución es bimodal.'; });
}

/* Nube de puntos con correlación r elegida, y la matriz de 2×2 al lado. */
function correlacion(c){
  const f=figura(c,'Correlación: la nube y la matriz'), r=rng(5), base=[];
  for(let i=0;i<90;i++) base.push([normal(r),normal(r)]);
  let rho=0.7;
  const caja=el('div',{class:'plot'}); f.append(caja);
  const P=Plano(caja,{xMin:-3.4,xMax:6.4,yMin:-3.4,yMax:3.4,alto:240});
  controlValor(f,{label:'r',min:-1,max:1,paso:.05,valor:rho,unidad:'',onChange:v=>{ rho=v; P.redibujar(); }});
  const L=lectura(f);
  P.dibujar(Q=>{ const s=Math.sqrt(Math.max(0,1-rho*rho));
    const pts=base.map(([u,v])=>[u,rho*u+s*v]);
    linea(Q,-3.3,0,3.3,0,'--axis',1); linea(Q,0,-3.3,0,3.3,'--axis',1);
    pts.forEach(([x,y])=>{ if(Math.abs(x)<3.3&&Math.abs(y)<3.3) Q.punto(x,y,{color:'--s1',r:3}); });
    /* matriz 2×2 con paleta divergente: azul positivo, rojo negativo */
    const x0=3.9,y0=1.6,t=1.1, celda=(i,j,v)=>{ const col=v>=0?'--s1':'--s8'; rect(Q,x0+j*t,y0-i*t,x0+(j+1)*t,y0-(i+1)*t,col,.15+.75*Math.abs(v),'--border'); texto(Q,x0+(j+.5)*t,y0-(i+.5)*t,fmt(v,2),{align:'center',dy:4,tam:12,bold:true,color:Math.abs(v)>.55?'--bg':'--ink'}); };
    celda(0,0,1); celda(1,1,1); celda(0,1,rho); celda(1,0,rho);
    texto(Q,x0+t*.5,y0+.25,'x',{align:'center'}); texto(Q,x0+t*1.5,y0+.25,'y',{align:'center'});
    L.set([['r',fmt(rho,2)],['lectura',Math.abs(rho)<.2?'casi sin relación lineal':(rho>0?'positiva':'negativa')+(Math.abs(rho)>.7?' y fuerte':' y moderada')]]); });
}

/* Las mismas barras: todas saturadas, o todo gris salvo la que importa. */
function preatentivo(c){
  const f=figura(c,'Atención dirigida'), regiones=['Norte','Centro','Sur','Austral','Valles','Costa','Altiplano'], val=[12,60,15,4,9,11,6];
  let modo='todo', dest=1;
  botones(f,[['todo','Sin atención dirigida'],['uno','Con atención dirigida']],modo,k=>{ modo=k; P.redibujar(); });
  const caja=el('div',{class:'plot'}); f.append(caja);
  const P=Plano(caja,{xMin:-0.6,xMax:7.2,yMin:-9,yMax:70,alto:240});
  const cols=['--s1','--s2','--s3','--s4','--s5','--s6','--s7'];
  P.dibujar(Q=>{ const orden=modo==='uno'?val.map((v,i)=>i).sort((a,b)=>val[b]-val[a]):val.map((v,i)=>i);
    orden.forEach((i,p)=>{ const col=modo==='uno'?(i===dest?'--s8':'--muted'):cols[i]; rect(Q,p+.1,0,p+.9,val[i],col,modo==='uno'&&i!==dest?.35:.85);
      texto(Q,p+.5,-4,regiones[i],{align:'center',tam:11,color:'--muted'}); });
    linea(Q,-.5,0,7.1,0,'--axis',1);
    if(modo==='uno'){ const p=orden.indexOf(dest); texto(Q,p+.95,val[dest]-3,'Centro concentra el 60 %',{tam:13,bold:true,color:'--s8'}); } });
  f.append(el('p',{class:'note'},'Los datos no cambian. Con atención dirigida, las barras van ordenadas, todo queda gris salvo el hallazgo, y el título es la conclusión.'));
}

/* El mismo gráfico en cinco pasos: de crudo a uno que comunica. */
function anatomia(c){
  const f=figura(c,'Anatomía de un buen gráfico'), r=rng(9), pts=[];
  for(let i=0;i<40;i++){ const s=40+r()*110, tipo=r()<.5?0:1; pts.push([s,(s*(tipo?3.1:2.3)+30*normal(r))/100,tipo]); }
  const pasos=['Paso 0: crudo, sin nada.','Paso 1: título que dice la conclusión.','Paso 2: ejes con nombre y unidad.','Paso 3: color con significado y etiqueta directa en vez de leyenda.','Paso 4: sin chartjunk: grilla tenue, sin marco.'];
  let k=0;
  const caja=el('div',{class:'plot'}); f.append(caja);
  const P=Plano(caja,{xMin:0,xMax:175,yMin:-1.4,yMax:6.4,alto:250});
  const msg=el('p',{class:'note'}); f.append(msg);
  const bAnt=el('button',{class:'btn',type:'button',onclick:()=>{ k=Math.max(0,k-1); P.redibujar(); }},'◀ Anterior');
  const bSig=el('button',{class:'btn primary',type:'button',onclick:()=>{ k=Math.min(4,k+1); P.redibujar(); }},'Paso siguiente ▶');
  f.append(el('div',{class:'controls'},bAnt,bSig));
  P.dibujar(Q=>{ const cx=Q.ctx, W=Q.ventana();
    if(k<4){ cx.save(); cx.strokeStyle=colorVar('--ink'); cx.lineWidth=2; cx.strokeRect(1,1,cx.canvas.width/(window.devicePixelRatio||1)-2,cx.canvas.height/(window.devicePixelRatio||1)-2); cx.restore();
      for(let x=25;x<175;x+=25) linea(Q,x,0,x,5.6,'--ink2',1); for(let y=1;y<6;y++) linea(Q,20,y,170,y,'--ink2',1); }
    else { for(let y=1;y<6;y++) linea(Q,20,y,170,y,'--grid',1); }
    linea(Q,20,0,170,0,'--axis',1.4); linea(Q,20,0,20,5.6,'--axis',1.4);
    pts.forEach(([x,y,t])=>Q.punto(x,y,{color:k>=3?(t?'--s8':'--muted'):'--s1',r:3.5}));
    if(k>=1) texto(Q,22,6.0,'Las casas con jardín cuestan más por cada m²',{tam:13,bold:true,color:'--ink'});
    if(k>=2){ texto(Q,95,-1.05,'Superficie (m²)',{align:'center',tam:12}); for(let x=50;x<=150;x+=50) texto(Q,x,-.45,String(x),{align:'center',tam:11,color:'--muted'});
      texto(Q,2,5.4,'Precio (millones)',{tam:12}); for(let y=1;y<=5;y++) texto(Q,17,y,String(y*100),{align:'right',tam:11,dy:4,color:'--muted'}); }
    else { texto(Q,95,-.7,'sup_m2',{align:'center',tam:11,color:'--muted'}); texto(Q,2,5.4,'precio',{tam:11,color:'--muted'}); }
    if(k>=3){ texto(Q,150,4.9,'con jardín',{tam:12,bold:true,color:'--s8'}); texto(Q,152,2.7,'sin jardín',{tam:12,color:'--muted'}); }
    msg.textContent=pasos[k]; bAnt.disabled=k===0; bSig.disabled=k===4; });
}

/* La misma pregunta decide la forma: distribución, relación, comparación o evolución. */
function elegir(c){
  const f=figura(c,'La pregunta elige el gráfico'), r=rng(3);
  const sueldos=Array.from({length:200},()=>Math.exp(6.4+.45*normal(r)));
  const horas=Array.from({length:40},()=>{ const h=r()*10; return [h,2.5+.38*h+.6*normal(r)]; });
  const votos=[['Centro',60],['Norte',14],['Sur',12],['Austral',5]];
  const dolar=Array.from({length:12},(_,i)=>930+Math.sin(i/2)*25+i*4+8*normal(r));
  const PREG={dist:['¿Cómo se reparten los sueldos?','Histograma'],rel:['¿Las horas de estudio se relacionan con la nota?','Scatter'],comp:['¿Qué región tuvo más votos?','Barras ordenadas'],evol:['¿Cómo cambió el dólar este año?','Línea']};
  let q='dist';
  botones(f,[['dist','Distribución'],['rel','Relación'],['comp','Comparación'],['evol','Evolución']],q,k=>{ q=k; P.redibujar(); });
  const caja=el('div',{class:'plot'}); f.append(caja);
  const P=Plano(caja,{xMin:0,xMax:10,yMin:0,yMax:10,alto:230});
  const msg=el('p',{class:'note'}); f.append(msg);
  P.dibujar(Q=>{ const map=(v,a,b,c0,c1)=>c0+(v-a)/(b-a)*(c1-c0);
    linea(Q,.5,.8,9.7,.8,'--axis',1.2); linea(Q,.5,.8,.5,9.6,'--axis',1.2);
    if(q==='dist'){ const k=16, a=200, b=2000, w=(b-a)/k, cnt=Array(k).fill(0); sueldos.forEach(x=>{ let i=Math.floor((x-a)/w); if(i>=0&&i<k) cnt[i]++; }); const m=Math.max(...cnt);
      cnt.forEach((n,i)=>rect(Q,map(a+i*w,a,b,.6,9.6),.8,map(a+(i+1)*w,a,b,.6,9.6),.8+n/m*8.4,'--s1',.55,true)); }
    if(q==='rel') horas.forEach(([h,n])=>Q.punto(map(h,0,10,.8,9.5),map(n,1,7.5,1,9.5),{color:'--s1',r:3.5}));
    if(q==='comp') votos.forEach(([nom,v],i)=>{ const y=8.4-i*2; rect(Q,.5,y-.7,map(v,0,65,.5,9.5),y+.7,i?'--muted':'--s1',i?.4:.8); texto(Q,map(v,0,65,.5,9.5),y,` ${nom} · ${v}`,{dy:4,tam:12}); });
    if(q==='evol'){ const cx=Q.ctx; cx.save(); cx.strokeStyle=colorVar('--s1'); cx.lineWidth=2.4; cx.beginPath(); dolar.forEach((v,i)=>{ const X=Q.X(map(i,0,11,.8,9.5)), Y=Q.Y(map(v,880,1010,1,9.5)); i?cx.lineTo(X,Y):cx.moveTo(X,Y); }); cx.stroke(); cx.restore(); }
    msg.textContent=PREG[q][0]+' → '+PREG[q][1]+'.'; });
}

/* Datos con un valor extremo: escala lineal frente a escala logarítmica. */
function escalaLog(c){
  const f=figura(c,'Escala lineal o logarítmica'), precios=[45,52,60,61,70,72,80,85,90,95,110,120,130,4500];
  let log=false;
  botones(f,[['lin','Escala lineal'],['log','Escala log']],'lin',k=>{ log=k==='log'; P.redibujar(); });
  const caja=el('div',{class:'plot'}); f.append(caja);
  const P=Plano(caja,{xMin:0,xMax:15,yMin:-1,yMax:10,alto:220});
  P.dibujar(Q=>{ const y=v=>log?(Math.log10(v)-1)/(4-1)*9:v/4600*9;
    linea(Q,.3,0,14.8,0,'--axis',1);
    precios.forEach((v,i)=>Q.punto(i+1,y(v),{color:v>1000?'--s8':'--s1',r:4}));
    const marcas=log?[10,100,1000]:[0,1000,2000,3000,4000];
    marcas.forEach(m=>{ const yy=log?y(m):y(m); linea(Q,.3,yy,14.8,yy,'--grid',1); texto(Q,.3,yy,String(m),{dy:-3,tam:11,color:'--muted'}); });
    texto(Q,14,y(4500),'propiedad de lujo',{align:'right',dy:-8,tam:11,color:'--s8'}); });
  f.append(el('p',{class:'note'},'En escala lineal un solo valor extremo aplasta al resto contra el piso. En escala log se ve la variación de los precios normales y el extremo sigue a la vista.'));
}

window.VIZ={bins,correlacion,preatentivo,anatomia,elegir,escalaLog};
})();
