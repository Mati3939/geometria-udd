/* Laboratorio del Bootcamp de Lenguajes.
   Memoria: programas cortos de C++ recorridos paso a paso, mostrando la pila
   (un marco por función), el montón y a qué apunta cada puntero. Las
   direcciones son inventadas pero consistentes, como las que mostraría un
   depurador.
   Polimorfismo: qué método corre según el lenguaje, el tipo declarado y el
   objeto real.

   montarLaboratorio(mount, {modo:'memoria'|'poli', prog, compacto, ...}) */
(()=>{
/* Cada paso: l = línea recién ejecutada, pila = marcos [nombre, vars], vars =
   [nombre, valor, dirección, apunta?], heap = bloques [dir, valor, estado],
   out = salida acumulada, msg = explicación. */
const V=(n,v,d,ap,cambio)=>[n,v,d,ap||null,!!cambio];
const PROGS={
  puntero:{t:'Un puntero a una variable', c:`int main() {
    int x = 10;
    int* p = &x;
    cout << *p << endl;
    *p = 20;
    cout << x << endl;
    return 0;
}`, pasos:[
  {l:1,pila:[['main',[]]],msg:'Empieza main: se abre su marco en la pila.'},
  {l:2,pila:[['main',[V('x','10','0x7f00')]]],msg:'x se crea en la pila, en la dirección 0x7f00, con valor 10.'},
  {l:3,pila:[['main',[V('x','10','0x7f00'),V('p','0x7f00','0x7f08','x')]]],msg:'&x es la dirección de x. p guarda esa dirección, no el 10.'},
  {l:4,pila:[['main',[V('x','10','0x7f00'),V('p','0x7f00','0x7f08','x')]]],out:'10\n',msg:'*p va a la dirección guardada y lee lo que hay: 10.'},
  {l:5,pila:[['main',[V('x','20','0x7f00','',true),V('p','0x7f00','0x7f08','x')]]],out:'10\n',msg:'*p = 20 escribe en la dirección de x. Cambia x sin nombrarla.'},
  {l:6,pila:[['main',[V('x','20','0x7f00'),V('p','0x7f00','0x7f08','x')]]],out:'10\n20\n',msg:'Imprime x, que ahora vale 20.'},
  {l:7,pila:[],out:'10\n20\n',fin:true,msg:'main termina y su marco sale de la pila.'}]},
  swap:{t:'Intercambiar por valor y por puntero', c:`void malo(int a, int b) {
    int t = a; a = b; b = t;
}
void bueno(int* a, int* b) {
    int t = *a; *a = *b; *b = t;
}
int main() {
    int x = 5, y = 9;
    malo(x, y);
    cout << x << " " << y << endl;
    bueno(&x, &y);
    cout << x << " " << y << endl;
}`, pasos:[
  {l:8,pila:[['main',[V('x','5','0x7f00'),V('y','9','0x7f04')]]],msg:'main crea x = 5 e y = 9.'},
  {l:9,pila:[['main',[V('x','5','0x7f00'),V('y','9','0x7f04')]],['malo',[V('a','5','0x7e00'),V('b','9','0x7e04')]]],msg:'Se llama a malo: se abre un marco nuevo y a, b reciben COPIAS de x e y.'},
  {l:2,pila:[['main',[V('x','5','0x7f00'),V('y','9','0x7f04')]],['malo',[V('a','9','0x7e00','',true),V('b','5','0x7e04','',true),V('t','5','0x7e08')]]],msg:'malo intercambia sus copias. x e y, en otro marco, no se enteran.'},
  {l:10,pila:[['main',[V('x','5','0x7f00'),V('y','9','0x7f04')]]],out:'5 9\n',msg:'malo terminó y su marco desapareció. Imprime 5 9: nada cambió.'},
  {l:11,pila:[['main',[V('x','5','0x7f00'),V('y','9','0x7f04')]],['bueno',[V('a','0x7f00','0x7e00','x'),V('b','0x7f04','0x7e08','y')]]],out:'5 9\n',msg:'Se llama a bueno con &x y &y: a y b guardan las direcciones de x e y.'},
  {l:5,pila:[['main',[V('x','9','0x7f00','',true),V('y','5','0x7f04','',true)]],['bueno',[V('a','0x7f00','0x7e00','x'),V('b','0x7f04','0x7e08','y'),V('t','5','0x7e10')]]],out:'5 9\n',msg:'*a = *b y *b = t escriben directo en x e y del marco de main.'},
  {l:12,pila:[['main',[V('x','9','0x7f00'),V('y','5','0x7f04')]]],out:'5 9\n9 5\n',fin:true,msg:'Imprime 9 5: esta vez sí se intercambiaron.'}]},
  arreglo:{t:'Un arreglo como parámetro', c:`void duplicar(int arr[], int n) {
    for (int i = 0; i < n; i++)
        arr[i] = arr[i] * 2;
}
int main() {
    int v[3] = {1, 2, 3};
    duplicar(v, 3);
    cout << v[0] << " " << v[1] << " " << v[2] << endl;
}`, pasos:[
  {l:6,pila:[['main',[V('v[0]','1','0x7f00'),V('v[1]','2','0x7f04'),V('v[2]','3','0x7f08')]]],msg:'El arreglo ocupa tres enteros seguidos en la pila.'},
  {l:7,pila:[['main',[V('v[0]','1','0x7f00'),V('v[1]','2','0x7f04'),V('v[2]','3','0x7f08')]],['duplicar',[V('arr','0x7f00','0x7e00','v[0]'),V('n','3','0x7e08')]]],msg:'arr no es una copia del arreglo: es un puntero al primer elemento de v.'},
  {l:3,pila:[['main',[V('v[0]','2','0x7f00','',true),V('v[1]','2','0x7f04'),V('v[2]','3','0x7f08')]],['duplicar',[V('arr','0x7f00','0x7e00','v[0]'),V('n','3','0x7e08'),V('i','0','0x7e0c')]]],msg:'i = 0: arr[0] es v[0], que pasa a 2.'},
  {l:3,pila:[['main',[V('v[0]','2','0x7f00'),V('v[1]','4','0x7f04','',true),V('v[2]','3','0x7f08')]],['duplicar',[V('arr','0x7f00','0x7e00','v[0]'),V('n','3','0x7e08'),V('i','1','0x7e0c')]]],msg:'i = 1: arr[1] está 4 bytes más allá, en v[1].'},
  {l:3,pila:[['main',[V('v[0]','2','0x7f00'),V('v[1]','4','0x7f04'),V('v[2]','6','0x7f08','',true)]],['duplicar',[V('arr','0x7f00','0x7e00','v[0]'),V('n','3','0x7e08'),V('i','2','0x7e0c')]]],msg:'i = 2: v[2] pasa a 6.'},
  {l:8,pila:[['main',[V('v[0]','2','0x7f00'),V('v[1]','4','0x7f04'),V('v[2]','6','0x7f08')]]],out:'2 4 6\n',fin:true,msg:'La función modificó el arreglo original: imprime 2 4 6.'}]},
  heap:{t:'new, delete y puntero colgante', c:`int main() {
    int* p = new int(7);
    cout << *p << endl;
    delete p;
    // *p ya no es válido
    p = nullptr;
    return 0;
}`, pasos:[
  {l:2,pila:[['main',[V('p','0x5000','0x7f00','montón')]]],heap:[['0x5000','7','vivo']],msg:'new reserva un entero en el montón con 7 y devuelve su dirección, que queda en p.'},
  {l:3,pila:[['main',[V('p','0x5000','0x7f00','montón')]]],heap:[['0x5000','7','vivo']],out:'7\n',msg:'*p lee el entero del montón: 7.'},
  {l:4,pila:[['main',[V('p','0x5000','0x7f00','colgante')]]],heap:[['0x5000','?','liberado']],out:'7\n',msg:'delete libera esa memoria, pero p sigue guardando la dirección: es un puntero colgante. Leer *p ahora es un error.'},
  {l:6,pila:[['main',[V('p','nullptr','0x7f00')]]],heap:[],out:'7\n',msg:'Asignar nullptr deja claro que p no apunta a nada.'},
  {l:7,pila:[],out:'7\n',fin:true,msg:'Fin. Todo lo que se pidió con new se devolvió con delete: no hay fuga de memoria.'}]},
  referencia:{t:'Paso por referencia (&)', c:`void sumarUno(int& n) {
    n = n + 1;
}
int main() {
    int edad = 20;
    sumarUno(edad);
    cout << edad << endl;
}`, pasos:[
  {l:5,pila:[['main',[V('edad','20','0x7f00')]]],msg:'edad vale 20.'},
  {l:6,pila:[['main',[V('edad','20','0x7f00')]],['sumarUno',[V('n','(alias)','0x7f00','edad')]]],msg:'n es una referencia: otro nombre para edad, con la misma dirección. No se copia nada.'},
  {l:2,pila:[['main',[V('edad','21','0x7f00','',true)]],['sumarUno',[V('n','(alias)','0x7f00','edad')]]],msg:'Cambiar n es cambiar edad.'},
  {l:7,pila:[['main',[V('edad','21','0x7f00')]]],out:'21\n',fin:true,msg:'Imprime 21. Con int n (sin &) habría impreso 20.'}]},
  objetos:{t:'Objetos en la pila y en el montón', c:`class Persona {
public:
    string nombre; int edad;
    Persona(string n, int e) : nombre(n), edad(e) {}
};
int main() {
    Persona a("Ana", 22);
    Persona* b = new Persona("Beto", 30);
    cout << a.nombre << " " << b->edad << endl;
    delete b;
}`, pasos:[
  {l:7,pila:[['main',[V('a.nombre','"Ana"','0x7f00'),V('a.edad','22','0x7f20')]]],msg:'a vive en la pila: sus atributos están dentro del marco de main.'},
  {l:8,pila:[['main',[V('a.nombre','"Ana"','0x7f00'),V('a.edad','22','0x7f20'),V('b','0x5000','0x7f28','montón')]]],heap:[['0x5000','Persona { "Beto", 30 }','vivo']],msg:'new crea el objeto en el montón; b solo guarda su dirección.'},
  {l:9,pila:[['main',[V('a.nombre','"Ana"','0x7f00'),V('a.edad','22','0x7f20'),V('b','0x5000','0x7f28','montón')]]],heap:[['0x5000','Persona { "Beto", 30 }','vivo']],out:'Ana 30\n',msg:'Con un objeto se usa el punto (a.nombre); con un puntero, la flecha (b->edad).'},
  {l:10,pila:[['main',[V('a.nombre','"Ana"','0x7f00'),V('a.edad','22','0x7f20'),V('b','0x5000','0x7f28','colgante')]]],heap:[['0x5000','?','liberado']],out:'Ana 30\n',fin:true,msg:'delete b libera el objeto del montón. a se libera sola al terminar main.'}]}
};

function labMemoria(sec,op){
  let clave=op.prog&&PROGS[op.prog]?op.prog:'puntero', k=0;
  const c=el('div',{class:'card'}); c.append(el('h3',{},'Memoria: pila, montón y punteros'));
  if(!op.compacto){
    c.append(el('p',{},'Cada paso ejecuta una línea de C++. A la derecha, la pila con un marco por función (el de más abajo es el actual) y el montón. Un puntero muestra la dirección que guarda y a qué apunta.'));
    const sel=el('select',{'aria-label':'Programa'}); Object.entries(PROGS).forEach(([k,p])=>sel.append(el('option',{value:k},p.t))); sel.value=clave;
    sel.addEventListener('change',()=>{ clave=sel.value; k=0; armar(); });
    c.append(el('div',{class:'controls'},el('label',{},'Programa:'),sel));
  }
  const estado=el('p',{class:'traza-estado'}), cod=el('pre',{class:'code traza-cod'}), mem=el('div',{class:'bl-mem'}), out=el('pre',{class:'code traza-out'});
  const grid=el('div',{class:'traza-grid'},el('div',{},el('p',{class:'traza-tit'},'Código'),cod,el('p',{class:'traza-tit'},'Salida'),out),el('div',{},mem));
  const bIni=el('button',{class:'btn',type:'button',onclick:()=>ir(0)},'⟲ Inicio');
  const bAnt=el('button',{class:'btn',type:'button',onclick:()=>ir(k-1)},'◀ Retroceder');
  const bSig=el('button',{class:'btn primary',type:'button',onclick:()=>ir(k+1)},'Avanzar ▶');
  const bFin=el('button',{class:'btn',type:'button',onclick:()=>ir(1e9)},'Al final');
  c.append(estado,grid,el('div',{class:'controls'},bIni,bAnt,bSig,bFin)); sec.append(c);
  let lineas=[];
  function armar(){ const P=PROGS[clave]; cod.textContent=''; lineas=[];
    P.c.split('\n').forEach((t,i)=>{ const ln=el('span',{class:'traza-l'},el('span',{class:'n'},String(i+1)),t||' '); cod.append(ln,'\n'); lineas.push(ln); }); ir(k); }
  function ir(n){
    const P=PROGS[clave].pasos; k=Math.max(0,Math.min(P.length-1,n)); const p=P[k];
    lineas.forEach((ln,i)=>ln.classList.toggle('act',!p.fin&&i+1===p.l));
    estado.textContent=`Paso ${k+1} de ${P.length}: ${p.msg}`;
    mem.textContent='';
    const pila=el('div',{class:'bl-zona'},el('p',{class:'traza-tit'},'Pila'));
    if(!p.pila.length) pila.append(el('div',{class:'traza-vacio'},'vacía'));
    p.pila.forEach((m,i)=>{ const caja=el('div',{class:'traza-frame'+(i===p.pila.length-1?' actual':'')},el('div',{class:'traza-fn'},m[0]+'( )'));
      if(!m[1].length) caja.append(el('div',{class:'traza-vacio'},'sin variables todavía'));
      m[1].forEach(([nom,val,dir,ap,cambio])=>{ const v=el('span',{class:'v'+(cambio?' cambio':'')+(ap==='colgante'?' colg':'')},val+(ap?(ap==='colgante'?'  ✕ colgante':'  → '+ap):''));
        caja.append(el('div',{class:'traza-var'},el('span',{class:'k'},nom),el('span',{class:'dir'},dir),v)); });
      pila.append(caja); });
    const heap=el('div',{class:'bl-zona'},el('p',{class:'traza-tit'},'Montón (heap)'));
    if(!(p.heap||[]).length) heap.append(el('div',{class:'traza-vacio'},'vacío'));
    (p.heap||[]).forEach(([dir,val,est])=>heap.append(el('div',{class:'bl-bloque '+est},el('span',{class:'dir'},dir),el('span',{class:'v'},est==='liberado'?'liberado':val))));
    mem.append(pila,heap);
    out.textContent=p.out||' ';
    bAnt.disabled=bIni.disabled=k===0; bSig.disabled=bFin.disabled=k===P.length-1;
  }
  armar();
}

/* ================= Polimorfismo ================= */
const LENG={
  cpp:{t:'C++ sin virtual', virt:false, cod:(dec,obj)=>`class Animal { public: string hablar() { return "..."; } };
class Perro : public Animal { public: string hablar() { return "Guau"; } };
class Gato  : public Animal { public: string hablar() { return "Miau"; } };

${dec}* a = new ${obj}();
cout << a->hablar();`},
  cppv:{t:'C++ con virtual', virt:true, cod:(dec,obj)=>`class Animal { public: virtual string hablar() { return "..."; } };
class Perro : public Animal { public: string hablar() override { return "Guau"; } };
class Gato  : public Animal { public: string hablar() override { return "Miau"; } };

${dec}* a = new ${obj}();
cout << a->hablar();`},
  java:{t:'Java', virt:true, cod:(dec,obj)=>`class Animal { String hablar() { return "..."; } }
class Perro extends Animal { @Override String hablar() { return "Guau"; } }
class Gato  extends Animal { @Override String hablar() { return "Miau"; } }

${dec} a = new ${obj}();
System.out.println(a.hablar());`},
  cs:{t:'C# con virtual y override', virt:true, cod:(dec,obj)=>`class Animal { public virtual string Hablar() { return "..."; } }
class Perro : Animal { public override string Hablar() { return "Guau"; } }
class Gato  : Animal { public override string Hablar() { return "Miau"; } }

${dec} a = new ${obj}();
Console.WriteLine(a.Hablar());`}
};
const SONIDO={Animal:'...',Perro:'Guau',Gato:'Miau'};
function labPoli(sec,op){
  let leng=op.leng||'cppv', obj=op.obj||'Perro', dec=op.dec||'Animal';
  const c=el('div',{class:'card'}); c.append(el('h3',{},'¿Qué método corre?'));
  if(!op.compacto) c.append(el('p',{},'La variable se declara con un tipo y apunta a un objeto que puede ser de una subclase. Con despacho dinámico manda el objeto real; sin él, manda el tipo declarado.'));
  const fila=(t,ops,act,f)=>{ const bs=ops.map(([k,x])=>{ const b=el('button',{class:'btn'+(k===act?' on':''),type:'button',onclick:()=>{ bs.forEach(y=>y.classList.toggle('on',y===b)); f(k); dib(); }},x); return b; }); c.append(el('div',{class:'controls'},el('label',{},t),...bs)); return bs; };
  if(!op.compacto){
    fila('Lenguaje:',Object.entries(LENG).map(([k,v])=>[k,v.t]),leng,k=>leng=k);
    fila('Se declara como:',[['Animal','Animal'],['real','el tipo real']],dec==='Animal'?'Animal':'real',k=>dec=k);
    fila('Objeto real:',[['Animal','Animal'],['Perro','Perro'],['Gato','Gato']],obj,k=>obj=k);
  }
  const zona=el('div'); c.append(zona); sec.append(c);
  function dib(){
    zona.textContent=''; const L=LENG[leng], d=dec==='real'?obj:dec;
    zona.append(el('pre',{class:'code'},L.cod(d,obj)));
    const corre=L.virt?obj:d;
    const res=el('div',{class:'bl-poli'});
    res.append(el('div',{class:'fila'},el('span',{class:'k'},'tipo declarado'),el('span',{class:'v'},d)));
    res.append(el('div',{class:'fila'},el('span',{class:'k'},'objeto real'),el('span',{class:'v'},obj)));
    res.append(el('div',{class:'fila gana'},el('span',{class:'k'},'corre'),el('span',{class:'v'},`${corre}${leng.startsWith('cpp')?'::':'.'}${leng==='cs'?'Hablar':'hablar'}() → "${SONIDO[corre]}"`)));
    zona.append(res);
    let exp;
    if(d===obj) exp='Tipo declarado y objeto real coinciden, así que no hay duda: corre el método de '+obj+'.';
    else if(!L.virt) exp='Sin virtual, C++ decide al compilar mirando el tipo declarado (Animal). Por eso corre la versión de Animal aunque el objeto sea un '+obj+'.';
    else if(leng==='java') exp='En Java todos los métodos de instancia son virtuales: se decide en ejecución mirando el objeto real.';
    else if(leng==='cs') exp='En C# el método del padre tiene que ser virtual y el del hijo override. Con eso, se decide en ejecución mirando el objeto real.';
    else exp='Con virtual, C++ decide en ejecución mirando el objeto real a través del puntero.';
    zona.append(el('p',{class:'note'},exp));
  }
  dib();
}

const MODOS={memoria:labMemoria,poli:labPoli};
function montarLaboratorio(sec,op){
  op=op||{};
  if(MODOS[op.modo]) return MODOS[op.modo](sec,op);
  const zona=el('div');
  const bts=[['memoria','Memoria y punteros'],['poli','Polimorfismo']].map(([k,t],i)=>{ const bb=el('button',{class:'btn'+(i===0?' on':''),type:'button',onclick:()=>{ bts.forEach(x=>x.classList.toggle('on',x===bb)); zona.textContent=''; MODOS[k](zona,{}); }},t); return bb; });
  sec.append(el('div',{class:'controls lab-modos'},...bts),zona);
  MODOS.memoria(zona,{});
}
window.montarLaboratorio=montarLaboratorio;

registerModule({
  id:'laboratorio', title:'Laboratorio', unidad:'lab',
  lead:'Dos herramientas: programas de C++ recorridos paso a paso para ver la pila, el montón y los punteros, y un comparador de qué método corre en cada lenguaje.',
  build(sec){ montarLaboratorio(sec,{}); }
});
})();
