const IMGT=["t0.jpg", "t1.jpg", "t2.jpg", "t3.jpg", "t4.jpg", "t5.jpg", "t6.jpg", "t7.jpg", "t8.jpg"];
const IMGS=["f0.jpg", "f1.jpg", "f2.jpg", "f3.jpg", "f4.jpg", "f5.jpg", "f6.jpg", "f7.jpg", "f8.jpg"];
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],z=$('z');
const names=["Designer suit", "Gota patti kurti", "Lehenga and blouse", "Embroidered suit", "Suit with lace border", "Flared kurti", "Sleeve work", "Embroidered set", "Lace sleeve design"],map={suit:'Designer Suit',kurti:'Kurti',lehenga:'Lehenga',work:'Blouse'};
const need={'Blouse':['bust','waist','shoulder','armhole','sleeve','length','neckf','neckb'],'Kurti':['bust','waist','hip','shoulder','armhole','sleeve','length','neckf','neckb'],'Lehenga':['bust','waist','hip','shoulder','armhole','sleeve','length','neckf','neckb','bottom']};
let step=0,cur=0,saved=[];
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
all('img[data-i]').forEach(i=>i.src=IMGT[i.dataset.i]);
function toggleLang(){store('bp_lang',document.body.classList.toggle('h'))}
function filt(k){let n=0;all('.gal figure').forEach(f=>{const s=k=='all'||(k=='fav'?saved.includes(+f.dataset.n):f.dataset.k==k);f.hidden=!s;f.classList.add('in');n+=s});$('none').hidden=n>0;all('.chips button').forEach(b=>b.classList.toggle('on',b.dataset.f==k))}
function paint(){all('.fav').forEach((b,i)=>{b.classList.toggle('on',saved.includes(i));b.setAttribute('aria-pressed',saved.includes(i))})}
function fav(i){saved=saved.includes(i)?saved.filter(x=>x!=i):saved.concat(i);store('bp_fav',saved);paint()}
function view(i){cur=(i+9)%9;$('zi').src=IMGS[cur];$('zn').textContent='Design '+(cur+1)+' · '+names[cur];if(!z.open)z.showModal();store('bp_seen',[cur].concat((store('bp_seen')||[]).filter(x=>x!=cur)).slice(0,4))}
function start(g){if(!F){location.href='order.html?g='+encodeURIComponent(g);return}$('o_g').value=g;fields();go(0);$('order').scrollIntoView()}
function like(){const k=all('.gal figure')[cur].dataset.k;location.href='order.html?g='+encodeURIComponent(map[k])+'&ref='+(cur+1)}
function fields(){const g=$('o_g').value,n=need[g]||all('.m').map(m=>m.dataset.m);all('.m').forEach(m=>m.hidden=!n.includes(m.dataset.m));$('mbox').hidden=$('o_mm').selectedIndex!=0}
function mark(k){all('.g').forEach(g=>g.classList.toggle('on',g.id=='g_'+k))}
function orderText(){const v=i=>$(i).value,m=$('o_mm').selectedIndex==0?all('[data-l]').filter(x=>x.value&&!x.parentNode.hidden).map(x=>x.dataset.l+' '+x.value).join(', '):'';
return ['New stitching order','Name: '+v('o_name'),'Mobile: '+v('o_p'),'Garment: '+v('o_g'),v('o_ref')?'Like design no. '+v('o_ref'):'',all('.add input:checked').length?'Add-ons: '+all('.add input:checked').map(x=>x.value).join(', '):'','Neck: '+v('o_n')+' | Sleeve: '+v('o_s')+' | Lining: '+v('o_li'),'Measurements: '+v('o_mm'),m,'Cloth: '+v('o_c'),'Needed by: '+(v('o_d')||'not fixed'),v('o_a')?'Note: '+v('o_a'):''].filter(Boolean).join('\n')}
function go(n){step=Math.max(0,Math.min(3,n));all('.step').forEach((s,i)=>s.hidden=i!=step);all('.prog>span').forEach((s,i)=>s.classList.toggle('on',i<=step));$('back').style.visibility=step?'visible':'hidden';$('next').hidden=step==3;$('sendb').hidden=step!=3;$('msg').textContent='';if(step==3)$('sum').textContent=orderText()}
function next_(){const bad=all('.step')[step].querySelectorAll('input:invalid');if(bad.length&&!bad[0].closest('[hidden]:not(.step)')){bad[0].reportValidity();return}go(step+1)}
function book(e){e.preventDefault();const v=i=>$(i).value;location.href='https://wa.me/919667689994?text='+encodeURIComponent('Visit request\nName: '+v('b_n')+'\nPurpose: '+v('b_w')+'\nDate: '+v('b_d')+'\nTime: '+v('b_t'))}
if($('b_d'))$('b_d').min=new Date().toLocaleDateString('en-CA');if($('o_d'))$('o_d').min=new Date().toLocaleDateString('en-CA');
function openWa(){location.href='https://wa.me/919667689994?text='+encodeURIComponent(orderText())}
function send(e){e.preventDefault();if(step<3){next_();return}
if(!$('o_name').value.trim()||!/^[0-9]{10}$/.test($('o_p').value)){$('msg').textContent='Enter your name and 10 digit mobile number. / नाम और मोबाइल नंबर भरें।';return}
const f=[...$('o_f').files];if(f.length&&navigator.canShare&&navigator.canShare({files:f})){$('msg').textContent='Choose WhatsApp, then Boutique By Prachi (96676 89994).';navigator.share({files:f,text:orderText()}).catch(x=>{if(x.name!='AbortError')openWa()});return}
if(f.length){$('msg').textContent='Please attach your photos in the WhatsApp chat.';setTimeout(openWa,1800)}else openWa()}
const F=document.querySelector('#order form');
if(F){
F.addEventListener('input',e=>{if(e.target.type!='file'){const d={};all('#order input:not([type=file]),#order select,#order textarea').forEach(x=>d[x.id]=x.value);store('bp_draft',d)}if(step==3)$('sum').textContent=orderText()});
$('o_g').onchange=$('o_mm').onchange=fields;
$('o_f').onchange=()=>{const p=$('prev');p.innerHTML='';[...$('o_f').files].forEach(f=>{const i=new Image();i.src=URL.createObjectURL(f);i.alt=f.name;p.append(i)})};
}
saved=store('bp_fav')||[];if(store('bp_lang'))document.body.classList.add('h');
if(F){const d=store('bp_draft')||{};for(const k in d)if($(k))$(k).value=d[k];const q=new URLSearchParams(location.search);if(q.get('g'))$('o_g').value=q.get('g');if(q.get('ref'))$('o_ref').value=q.get('ref');fields();go(0)}
if($('none')){paint();filt('all')}
if('IntersectionObserver'in window){all('.rv').forEach(x=>x.classList.remove('in'));document.documentElement.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));all('.rv').forEach(x=>o.observe(x))}
function side(){const s=$('side');if(!s)return;const a=all('.add input:checked').map(x=>x.value);s.textContent=[$('o_g').value,'Neck: '+$('o_n').value,'Sleeve: '+$('o_s').value,'Lining: '+$('o_li').value,a.length?'Add-ons: '+a.join(', '):'',$('o_ref').value?'Design no. '+$('o_ref').value:'',$('o_d').value?'Needed by: '+$('o_d').value:''].filter(Boolean).join('\n')}
if(F){F.addEventListener('input',side);F.addEventListener('change',side);side()}
function soon(n,b){const d=new Date();d.setDate(d.getDate()+n);$('o_d').value=d.toLocaleDateString('en-CA');all('.quick button').forEach(x=>x.classList.toggle('on',x==b));side()}
function find(q){q=q.trim().toLowerCase();let n=0;all('.gal figure').forEach(f=>{const s=f.textContent.toLowerCase().includes(q);f.hidden=!s;n+=s});$('none').hidden=n>0;all('.chips button').forEach(b=>b.classList.remove('on'))}
function help_(){start($('h_1').value)}
const seen=store('bp_seen')||[];if($('seen')&&seen.length){$('seen').hidden=false;seen.forEach(i=>{const a=document.createElement('a');a.href='designs.html';const m=new Image();m.src=IMGT[i];m.alt='Design '+(i+1);a.append(m);$('seenrow').append(a)})}

function budget(){const b=$('bud');if(!b)return;const [a,z]=b.value.split('-').map(Number);all('.gal figure').forEach(f=>f.classList.toggle('off',+f.dataset.p<a||+f.dataset.p>z));$('none').hidden=all('.gal figure').some(f=>!f.hidden&&!f.classList.contains('off'))}
if($('bud')){const A=filt,B=find;filt=k=>{A(k);budget()};find=q=>{B(q);budget()};budget()}
