const vf=x=>x?"V":"F";
const OPS=[
{s:"¬",n:"NÃO (negação)",r:"Inverte o valor: o que é V vira F e o que é F vira V.",e:"“Não está chovendo.”",u:1,f:a=>!a},
{s:"∧",n:"E (conjunção)",r:"Só é V quando os dois lados são V.",e:"“Tenho fome E tenho dinheiro”: só almoço se as duas coisas acontecerem.",f:(a,b)=>a&&b},
{s:"∨",n:"OU (disjunção)",r:"É F apenas quando os dois lados são F.",e:"“Vou de ônibus OU de carro”: basta uma opção funcionar.",f:(a,b)=>a||b},
{s:"⊕",n:"OU exclusivo",r:"É V quando os valores são diferentes.",e:"“Café OU chá” no combo: só pode um dos dois.",f:(a,b)=>a!==b},
{s:"→",n:"SE...ENTÃO (condicional)",r:"Só é F quando A é V e B é F: promessa quebrada.",e:"“Se eu estudar, passo.” Só falhou quem estudou e não passou.",f:(a,b)=>!a||b},
{s:"↔",n:"SE E SOMENTE SE (bicondicional)",r:"É V quando A e B têm o mesmo valor.",e:"“Passo se e somente se tirar 7”: as duas coisas andam juntas.",f:(a,b)=>a===b}
];
const cell=x=>`<td class="${x?"v":"f"}">${vf(x)}</td>`;
function mini(o){
  const rows=o.u?[[1],[0]]:[[1,1],[1,0],[0,1],[0,0]];
  return `<table class="mini"><caption class="sr">Tabela verdade: ${o.n}</caption><tr><th scope="col">A</th>${o.u?"":'<th scope="col">B</th>'}<th scope="col" class="main">${o.u?"¬A":"A "+o.s+" B"}</th></tr>`+
    rows.map(r=>`<tr><td>${vf(r[0])}</td>${o.u?"":`<td>${vf(r[1])}</td>`}${cell(o.u?o.f(r[0]):o.f(r[0],r[1]))}</tr>`).join("")+"</table>";
}
document.getElementById("ops").innerHTML=OPS.map(o=>`<div class="op"><div class="s">${o.s}</div><b>${o.n}</b><p>${o.r}</p><p class="mu">${o.e}</p>${mini(o)}</div>`).join("");

/* Analisador de expressões */
function tokenize(s){
  s=s.toUpperCase().replace(/<->|<=>/g,"↔").replace(/->|=>/g,"→").replace(/&&|&/g,"∧").replace(/\|\||\|/g,"∨").replace(/[!~]/g,"¬").replace(/\^/g,"⊕").replace(/\s+/g,"");
  const t=s.split("");
  for(const c of t) if(!/[A-Z()¬∧∨⊕→↔]/.test(c)) throw "Símbolo não reconhecido: "+c;
  return t;
}
let T,I;
function parse(s){T=tokenize(s);I=0;if(!T.length)throw "Digite uma expressão.";const n=bi();if(I<T.length)throw "Símbolo inesperado: "+T[I];return n}
function bi(){let l=imp();while(T[I]==="↔"){I++;l={op:"↔",l,r:imp()}}return l}
function imp(){const l=or();if(T[I]==="→"){I++;return{op:"→",l,r:imp()}}return l}
function or(){let l=and();while(T[I]==="∨"||T[I]==="⊕"){const op=T[I++];l={op,l,r:and()}}return l}
function and(){let l=not();while(T[I]==="∧"){I++;l={op:"∧",l,r:not()}}return l}
function not(){
  const c=T[I];
  if(c==="¬"){I++;return{op:"¬",a:not()}}
  if(c==="("){I++;const n=bi();if(T[I]!==")")throw "Falta fechar um parêntese.";I++;return n}
  if(c&&/[A-Z]/.test(c)){I++;return{op:"var",n:c}}
  throw "Expressão incompleta: faltou uma letra ou parêntese.";
}
const str=n=>n.op==="var"?n.n:n.op==="¬"?"¬"+str(n.a):"("+str(n.l)+" "+n.op+" "+str(n.r)+")";
function ev(n,e){
  switch(n.op){case"var":return e[n.n];case"¬":return !ev(n.a,e);
  case"∧":return ev(n.l,e)&&ev(n.r,e);case"∨":return ev(n.l,e)||ev(n.r,e);
  case"⊕":return ev(n.l,e)!==ev(n.r,e);case"→":return !ev(n.l,e)||ev(n.r,e);
  case"↔":return ev(n.l,e)===ev(n.r,e)}
}
function vars(n,s=new Set()){if(n.op==="var")s.add(n.n);else{if(n.a)vars(n.a,s);if(n.l){vars(n.l,s);vars(n.r,s)}}return s}
function subs(n,l=[],seen=new Set()){
  if(n.op==="var")return l;
  if(n.a)subs(n.a,l,seen);else{subs(n.l,l,seen);subs(n.r,l,seen)}
  const k=str(n);if(!seen.has(k)){seen.add(k);l.push(n)}return l;
}
function build(){
  const out=document.getElementById("out");
  try{
    const ast=parse(document.getElementById("expr").value);
    const vs=[...vars(ast)].sort();
    if(vs.length>5)throw "Use no máximo 5 variáveis diferentes.";
    const cols=subs(ast);
    const total=1<<vs.length, res=[];
    let h="<tr>"+vs.map(v=>`<th scope="col">${v}</th>`).join("");
    if(!cols.length)cols.push(ast);
    h+=cols.map((c,i)=>`<th scope="col" class="${i===cols.length-1?"main":""}">${str(c)}</th>`).join("")+"</tr>";
    let body="";
    for(let r=0;r<total;r++){
      const env={};vs.forEach((v,i)=>env[v]=!((r>>(vs.length-1-i))&1));
      body+="<tr>"+vs.map(v=>`<td>${vf(env[v])}</td>`).join("")+cols.map(c=>cell(ev(c,env))).join("")+"</tr>";
      res.push(ev(ast,env));
    }
    const tipo=res.every(x=>x)?["ok","Tautologia: o resultado é sempre V, não importa os valores das letras."]
      :res.every(x=>!x)?["no","Contradição: o resultado é sempre F, não importa os valores das letras."]
      :["info","Contingência: o resultado depende dos valores das letras (às vezes V, às vezes F)."];
    out.innerHTML=`<p class="mu leg">V = Verdadeiro · F = Falso</p><div class="scroll" tabindex="0" role="region" aria-label="Tabela verdade, use as setas para rolar"><table><caption class="sr">Tabela verdade de ${str(ast)}</caption>${h}${body}</table></div><div class="msg ${tipo[0]}">${tipo[1]}</div><p class="mu" style="margin-top:10px">São ${total} linhas porque ${vs.length} letra${vs.length>1?"s":""} geram 2<sup>${vs.length}</sup> combinações. Cada coluna resolve um pedaço da expressão, de dentro para fora.</p>`;
  }catch(e){out.innerHTML=`<div class="msg no">${e}</div>`}
}
const inp=document.getElementById("expr");
const NOMES={"¬":"NÃO","∧":"E","∨":"OU","⊕":"OU exclusivo","→":"SE...ENTÃO","↔":"SE E SOMENTE SE","(":"abre parêntese",")":"fecha parêntese"};
document.getElementById("syms").innerHTML=["A","B","C","¬","∧","∨","⊕","→","↔","(",")"].map(s=>`<button class="sym" data-s="${s}" aria-label="Inserir ${NOMES[s]||s}">${s}</button>`).join("");
document.getElementById("syms").onclick=e=>{const s=e.target.dataset.s;if(!s)return;const a=inp.selectionStart??inp.value.length,b=inp.selectionEnd??a;inp.value=inp.value.slice(0,a)+s+inp.value.slice(b);inp.focus();inp.setSelectionRange(a+1,a+1)};
document.getElementById("exs").innerHTML=[["Condicional","(A ∧ B) → C"],["De Morgan","¬(A ∨ B) ↔ (¬A ∧ ¬B)"],["Terceiro excluído","A ∨ ¬A"],["Contradição","A ∧ ¬A"]].map(x=>`<button data-x="${x[1]}">${x[0]}: ${x[1]}</button>`).join("");
document.getElementById("exs").onclick=e=>{const x=e.target.dataset.x;if(x){inp.value=x;build()}};
document.getElementById("gen").onclick=build;
document.getElementById("clr").onclick=()=>{inp.value="";document.getElementById("out").innerHTML="";inp.focus()};
inp.addEventListener("keydown",e=>{if(e.key==="Enter")build()});
build();

/* Quiz */
let q,score=0,tot=0,done=false;
function nq(foco){
  const o=OPS[Math.floor(Math.random()*OPS.length)],a=Math.random()<.5,b=Math.random()<.5;
  q={o,a,b,ans:o.u?o.f(a):o.f(a,b)};done=false;
  document.getElementById("qt").textContent=o.u?`Se A = ${vf(a)}, qual é o valor de ¬A?`:`Se A = ${vf(a)} e B = ${vf(b)}, qual é o valor de A ${o.s} B?`;
  document.getElementById("fb").innerHTML="";document.getElementById("bn").hidden=true;
  if(foco)document.getElementById("qt").focus();
}
function ans(x){
  if(done)return;done=true;tot++;
  const ok=x===q.ans;if(ok)score++;
  document.getElementById("fb").innerHTML=`<div class="msg ${ok?"ok":"no"}">${ok?"Correto!":"Quase."} O resultado é ${vf(q.ans)}. Regra do ${q.o.n}: ${q.o.r}</div>`;
  document.getElementById("sc").textContent=`Acertos: ${score} de ${tot}`;
  document.getElementById("bn").hidden=false;document.getElementById("bn").focus();
}
document.getElementById("bv").onclick=()=>ans(true);
document.getElementById("bf").onclick=()=>ans(false);
document.getElementById("bn").onclick=()=>nq(true);
nq();

/* Tema claro/escuro */
document.getElementById("tema").onclick=()=>{
  const r=document.documentElement,b=document.getElementById("tema");
  const escuro=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
  r.dataset.theme=escuro?"light":"dark";
  b.textContent=escuro?"🌙":"☀️";
};

/* Acessibilidade: tamanho do texto e alto contraste */
(function(){
  const niveis=[1,1.15,1.3,1.5],r=document.documentElement;
  const fm=document.getElementById("fm"),fp=document.getElementById("fp"),ac=document.getElementById("ac");
  let n=0,alto=false;
  try{const s=JSON.parse(localStorage.getItem("logicalab-acess")||"{}");n=Math.min(Math.max(s.n|0,0),niveis.length-1);alto=!!s.alto}catch(e){}
  function aplicar(){
    document.body.style.zoom=niveis[n];
    if(alto)r.dataset.contrast="alto";else r.removeAttribute("data-contrast");
    ac.setAttribute("aria-pressed",String(alto));
    try{localStorage.setItem("logicalab-acess",JSON.stringify({n,alto}))}catch(e){}
  }
  fm.onclick=()=>{if(n>0){n--;aplicar()}};
  fp.onclick=()=>{if(n<niveis.length-1){n++;aplicar()}};
  ac.onclick=()=>{alto=!alto;aplicar()};
  aplicar();
})();
