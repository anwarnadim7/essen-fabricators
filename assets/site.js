window.__cats=["bridge", "bridge", "peb", "peb", "peb", "vessel"];

(function(){
var head=document.querySelector('.site-head');
if(head){var onScroll=function(){head.classList.toggle('scrolled',window.scrollY>8);};
window.addEventListener('scroll',onScroll,{passive:true});onScroll();}
var b=document.querySelector('.burger'),d=document.getElementById('drawer');
if(b&&d){var closeTimer=null;
function setOpen(open,focus){clearTimeout(closeTimer);
b.setAttribute('aria-expanded',String(open));
b.setAttribute('aria-label',open?'Close menu':'Open menu');
document.body.classList.toggle('nav-open',open);
if(open){d.hidden=false;requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('open');});});
if(focus){var first=d.querySelector('a');if(first)first.focus();}}
else{d.classList.remove('open');
closeTimer=setTimeout(function(){d.hidden=true;},260);
if(focus)b.focus();}}
b.addEventListener('click',function(){setOpen(d.hidden||!d.classList.contains('open'),false);});
d.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false,false);});
document.addEventListener('keydown',function(e){
if(e.key==='Escape'&&d.classList.contains('open'))setOpen(false,true);});
window.addEventListener('resize',function(){
if(window.innerWidth>1220&&d.classList.contains('open'))setOpen(false,false);});}
var input=document.querySelector('[data-filter-input]'),cards=[].slice.call(document.querySelectorAll('#catalogue .card'));
var chips=[].slice.call(document.querySelectorAll('[data-filter]')),active='all';
function apply(){var q=input?input.value.toLowerCase():'';
cards.forEach(function(card,i){var c=window.__cats?window.__cats[i]:null;
var text=card.textContent.toLowerCase();var show=(!q||text.indexOf(q)>-1);
if(active!=='all'&&c&&c!==active)show=false;card.style.display=show?'':'none';});}
if(input)input.addEventListener('input',apply);
chips.forEach(function(ch){ch.addEventListener('click',function(){active=ch.dataset.filter;
chips.forEach(function(x){x.classList.toggle('active',x===ch);});apply();});});
var form=document.getElementById('rfq');
if(form){var steps=[].slice.call(form.querySelectorAll('fieldset[data-step]'));
var dots=[].slice.call(form.querySelectorAll('.rfq-steps li'));
var back=document.getElementById('rfq-back'),next=document.getElementById('rfq-next'),
send=document.getElementById('rfq-send'),err=document.getElementById('rfq-error'),cur=0;
var params=new URLSearchParams(location.search);
if(params.get('category'))form.category.value=params.get('category');
if(params.get('product'))form.product.value=params.get('product');
function show(){steps.forEach(function(s,i){s.hidden=i!==cur;});
dots.forEach(function(s,i){s.className=i===cur?'active':(i<cur?'done':'');});
back.hidden=cur===0;next.hidden=cur===steps.length-1;send.hidden=cur!==steps.length-1;
if(cur===steps.length-1){var f=new FormData(form),lines=[];
f.forEach(function(v,k){if(v&&k!=='website')lines.push(k+': '+v);});
document.getElementById('rfq-summary').textContent=lines.join('\n');}}
function valid(){var ok=true;steps[cur].querySelectorAll('[required]').forEach(function(el){
if(!el.value.trim())ok=false;
if(el.type==='email'&&el.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value))ok=false;});
err.hidden=ok;if(!ok)err.textContent='Please complete the required fields correctly before continuing.';
return ok;}
next.addEventListener('click',function(){if(valid()&&cur<steps.length-1){cur++;show();}});
back.addEventListener('click',function(){if(cur>0){cur--;show();}});
form.addEventListener('submit',function(e){e.preventDefault();
if(form.website.value)return;if(!valid())return;
var f=new FormData(form),lines=[];
f.forEach(function(v,k){if(v&&k!=='website')lines.push(k+': '+v);});
location.href='mailto:admin@essenfabricators.com?subject='+
encodeURIComponent('Quotation request — '+(f.get('category')||'Essen Fabricators'))+
'&body='+encodeURIComponent(lines.join('\n'));});
show();}
})();
