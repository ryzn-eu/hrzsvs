'use strict';
const byId=id=>document.getElementById(id);
const mobile=byId('mobile'),nav=byId('links');
function toggle(open){
 nav.classList.toggle('open',open);mobile.setAttribute('aria-expanded',String(open));
 mobile.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
mobile.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!event.target.closest('#mobile'))toggle(false)});
window.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const links=[...nav.querySelectorAll('a')];
function highlight(){
 const current=links.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<=135).at(-1);
 for(const a of links)if(a===current&&byId('download').getBoundingClientRect().top>160)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
const slides=[
 ['Meridiano','meridiano','Un cristallo azzurro sospeso sopra un lago al tramonto'],
 ['Onda','Onda','Una matrice di cubi azzurri si muove in un paesaggio marino'],
 ['Studio','Studio','Una scultura blu metallizzata illuminata in studio']
];
const scene=byId('scene');let index=0;
function slide(direction){
 index=(index+direction+slides.length)%slides.length;
 const next=index,[name,file,alt]=slides[index],pic=new Image();
 pic.onload=()=>{
  if(next!==index)return;
  scene.src=pic.src;scene.alt=alt;byId('num').textContent='0'+(index+1);
  byId('sceneName').textContent=name;
  document.querySelector('.progress div').style.width=(index+1)*100/slides.length+'%';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)scene.animate([{opacity:.32},{opacity:1}],{duration:420,easing:'ease-out'});
 };
 pic.src='assets/'+file+'.webp';
}
document.querySelector('.prev').onclick=()=>slide(-1);
document.querySelector('.next').onclick=()=>slide(1);
const shot=byId('shot'),lightbox=byId('lightbox');
function enlarge(node){byId('fullImage').src=node.src;byId('fullImage').alt=node.alt;lightbox.showModal()}
byId('enlarge').onclick=()=>enlarge(shot);
byId('expandScene').onclick=()=>enlarge(scene);
lightbox.onclick=e=>{if(e.target!==byId('fullImage'))lightbox.close()};
const panels=[...document.querySelectorAll('.tab')];
for(const btn of panels)btn.onclick=()=>{
 for(const b of panels){b.classList.toggle('selected',btn===b);b.setAttribute('aria-pressed',String(btn===b))}
 shot.src='assets/'+btn.dataset.view+'.webp';shot.alt=btn.querySelector('span').textContent;
};
const scripts={"onda": "sky #0c1935 #407799 0.025\ncamera 2 4 9 0 1 0\nsurface blu #39d6ed 0.6 0.22 0\nrepeat i 9\n mesh A$i box blu i-4 0 0 0.8 1 1\n drive A$i sy 2+sin(t*2+i)\n drive A$i y 1+0.5*sin(t*2+i)\nend\nlight Sole sun #ffedc9 4 4 9 4\n", "rotazione": "sky #142139 #e3a978 0.02\ncamera 4 3 6 0 1 0\nsurface rame #ff9155 0.7 0.2 0.1\nmesh Anello knot rame 0 1 0 3 3 3\ndrive Anello ry t*0.6\nlight Sole sun #fff2d6 3 5 7 4\nlight Cielo ambient #d8edff 1 0 4 0\n", "luce": "sky #0c1530 #1b2549 0.03\ncamera 2 3 6 0 1 0\nsurface viola #a682ff 0.3 0.4 0.3\nmesh Prisma prism viola 0 1 0 2 2 2\nlight Faro point #ffc070 12 1 3 2\ndrive Faro power 12+9*sin(t*2)\ndrive Prisma ry t*0.24\n"};
const notes={rotazione:'La variabile t misura il tempo in secondi. Cambia il coefficiente 0.6 per regolare la velocità di rotazione.',onda:'Il ciclo crea nove cubi. Varia il fattore 2 nelle due formule per modificare la velocità dell’onda.',luce:'Il comando drive varia la potenza del faro. Sostituisci #ffc070 con #7dd8ff per ottenere una luce fredda.'};
const picker=byId('example'),code=byId('exampleCode');
function sample(){
 const id=picker.value;
 byId('exampleNote').textContent=notes[id];byId('exampleDownload').href='examples/'+id+'.rzs';
 code.replaceChildren();
 scripts[id].trimEnd().split('\n').forEach((line,i)=>{
  const n=document.createElement('span');n.className='ln';n.setAttribute('aria-hidden','true');n.textContent=i+1;code.append(n);
  const fragments=line.split(/(\b(?:surface|mesh|camera|sky|drive|repeat|light|end)\b|#[\da-f]{6})/gi);
  for(const s of fragments){
   if(!s)continue;
   if(/^(surface|mesh|camera|sky|drive|repeat|light|end|#.{6})$/.test(s)){
    const tok=document.createElement(s[0]==='#'?'i':'b');tok.textContent=s;code.append(tok);
   }else code.append(document.createTextNode(s));
  }
  code.append(document.createTextNode('\n'));
 });
 code.parentElement.scrollLeft=0;
}
picker.onchange=sample;sample();
let timer;
async function copy(value,success){
 let done=false;
 try{await navigator.clipboard.writeText(value);done=true}catch{
  const area=document.createElement('textarea');area.value=value;document.body.append(area);area.select();
  try{done=document.execCommand('copy')}finally{area.remove()}
 }
 const feedback=byId('feedback');feedback.textContent=done?success:'Seleziona e copia il testo manualmente';feedback.hidden=false;
 clearTimeout(timer);timer=setTimeout(()=>feedback.hidden=true,2800);
}
byId('copyExample').onclick=()=>copy(scripts[picker.value],'Codice copiato');
document.querySelectorAll('[data-hash]').forEach(btn=>btn.onclick=()=>copy(btn.dataset.hash,'Impronta SHA-256 copiata'));
