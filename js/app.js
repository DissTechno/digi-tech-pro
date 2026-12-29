// Pour ajouter une photo : remplir img
const P=[
{n:'Gourde personnalisée',c:'Gourdes',p:120000,img:''},{n:'Gourde Diamant',c:'Gourdes',img:''},
{n:'Coque photo',c:'Téléphone',p:80000,img:''},{n:'Chargeur personnalisé',c:'Téléphone',img:''},
{n:'Bijou prénom',c:'Bijoux',p:40000,img:''},{n:'Photo cadre',c:'Décoration',p:200000,fixe:1,img:''},
{n:'Tasse',c:'Cadeaux',img:''},{n:'Peluche',c:'Cadeaux',img:''},{n:'Pochette',c:'Cadeaux',img:''},{n:'Textile',c:'Cadeaux',img:''},{n:'Pack cadeau',c:'Cadeaux',img:''}];
const G=["images/photo-01.jpg", "images/photo-02.jpg", "images/photo-03.jpg", "images/photo-04.jpg", "images/photo-05.jpg", "images/photo-06.jpg", "images/photo-07.jpg", "images/photo-08.jpg", "images/photo-09.jpg", "images/photo-10.jpg", "images/photo-11.jpg", "images/photo-12.jpg", "images/photo-13.jpg", "images/photo-14.jpg", "images/photo-15.jpg", "images/photo-16.jpg", "images/photo-17.jpg", "images/photo-18.jpg", "images/photo-19.jpg"];
P.push(...[['Pendentif photo','Bijoux'],['Plaque photo','Bijoux'],['Bracelet photo','Bijoux'],['Porte-clés photo','Cadeaux'],['Éventail personnalisé','Événements'],['Livre souvenir','Événements']].map(([n,c])=>({n,c,img:''})));
const M={'Gourde personnalisée':17,'Coque photo':7,'Photo cadre':9,'Pendentif photo':10,'Plaque photo':5,'Bracelet photo':11,'Porte-clés photo':8,'Éventail personnalisé':6,'Livre souvenir':18};
for(const x of P)x.img=G[M[x.n]]||'';
P.splice(0,P.length,...P.filter(x=>x.img));
for(const e of document.querySelectorAll('[data-g]'))e.src=G[e.dataset.g];
for(const e of document.querySelectorAll('[data-poster]'))e.poster=G[e.dataset.poster];
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const z=document.getElementById('zoom');if(b.dataset.z){const i=document.getElementById('big');i.src=G[b.dataset.z];i.alt=b.querySelector('img').alt;z.showModal()}if(b.id==='zx')z.close()});
const $=id=>document.getElementById(id),gnf=v=>v.toLocaleString('fr-FR')+' GNF';
let cat='Tout',cart={};
try{const s=JSON.parse(localStorage.getItem('panier'))||{};for(const x of P)if(s[x.n]>0)cart[x.n]=s[x.n]}catch(e){}
function shop(){
 $('cats').replaceChildren(...['Tout',...new Set(P.map(x=>x.c))].map(c=>{const b=document.createElement('button');b.textContent=c;b.className=c===cat?'':'alt';b.onclick=()=>{cat=c;shop()};return b}));
 const f=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase(),r=f($('q').value);
 $('grid').innerHTML=P.map((x,i)=>(cat==='Tout'||cat===x.c)&&f(x.n).includes(r)?`<article class="card"><div class="img">${x.img?`<img src="${x.img}" alt="${x.n}">`:x.n[0]}</div><h3>${x.n}</h3><div class="prix${x.p?'':' q'}">${x.p?(x.fixe?'':'Dès ')+gnf(x.p):'Prix sur demande'}</div><small>Personnalisable</small><button data-add="${i}">Ajouter au panier</button></article>`:'').join('');
}
function draw(){
 const L=P.filter(x=>cart[x.n]),z=$('zone').value;
 $('n2').textContent=$('n').textContent=L.reduce((s,x)=>s+cart[x.n],0);
 $('lines').innerHTML=L.map(x=>`<div class="line"><span>${x.n}</span><button class="alt" data-q="-1" data-i="${P.indexOf(x)}" aria-label="Retirer un">−</button><b>${cart[x.n]}</b><button class="alt" data-q="1" data-i="${P.indexOf(x)}" aria-label="Ajouter un">+</button></div>`).join('')||'<p>Votre panier est vide.</p>';
 const sous=L.reduce((s,x)=>s+(x.p||0)*cart[x.n],0),frais=z==='Conakry urgent'?30000:0;
 const t=L.length?'Total estimé : '+gnf(sous+frais)+(L.some(x=>!x.p)?' + articles à chiffrer':'')+(frais?' (urgence comprise)':'')+', frais de livraison selon le lieu, à confirmer':'';
 $('total').textContent=t;
 const msg=['Bonjour DIGI-TECH PRO, voici ma commande :',...L.map(x=>`- ${cart[x.n]} × ${x.n}`),t,'Nom : '+$('nom').value,'Lieu : '+$('lieu').value+' ('+z+')','Personnalisation : '+$('note').value].join('\n');
 $('send').href='https://wa.me/224611769641?text='+encodeURIComponent(msg);
 try{localStorage.setItem('panier',JSON.stringify(cart))}catch(e){}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.add){const x=P[b.dataset.add];cart[x.n]=(cart[x.n]||0)+1;draw();b.textContent='Ajouté ✓'}
 if(b.dataset.q){const x=P[b.dataset.i];cart[x.n]+=+b.dataset.q;if(cart[x.n]<1)delete cart[x.n];draw()}
 if(b.classList.contains('open')){$('err').textContent='';draw();$('dlg').showModal()}
 if(b.id==='close')$('dlg').close();
});
for(const id of ['nom','lieu','zone','note'])$(id).oninput=draw;
$('send').onclick=e=>{if(!Object.keys(cart).length||!$('nom').value.trim()||!$('lieu').value.trim()){e.preventDefault();$('err').textContent='Ajoutez un article, puis indiquez votre nom et votre lieu.'}};
const R=document.documentElement;try{const t=localStorage.getItem('theme');if(t)R.dataset.theme=t}catch(e){}
$('theme').onclick=()=>{const d=R.dataset.theme?R.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;R.dataset.theme=d?'light':'dark';try{localStorage.setItem('theme',R.dataset.theme)}catch(e){}};
shop();draw();
$('q').oninput=()=>{cat='Tout';shop();if(!$('grid').innerHTML)$('grid').textContent='Aucun produit trouvé.'};
$('q').onkeydown=e=>{if(e.key==='Enter')$('boutique').scrollIntoView()};
const S=[...document.querySelectorAll('.gal button')],V=document.querySelector('.gal');let k=0,timer=0,x0=0;
const go=n=>{S[k].classList.remove('on');k=(n+S.length)%S.length;S[k].classList.add('on');S[k].style.setProperty('--p',`url(${S[k].querySelector('img').src})`);$('num').textContent=(k+1)+' / '+S.length};
const play=on=>{clearInterval(timer);timer=on?setInterval(()=>{if(!$('zoom').open)go(k+1)},4000):0;$('pp').textContent=on?'Pause':'Lecture'};
const move=d=>{play(false);go(k+d)};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('pp').onclick=()=>play(!timer);
V.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
V.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){e.preventDefault();move(d<0?1:-1)}});
go(0);play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
