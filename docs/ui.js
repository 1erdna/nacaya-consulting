const nav=document.querySelector('nav'),toggle=document.querySelector('#toggle');
const groups=[...nav.querySelectorAll('.group button')];
function close(except){for(const b of groups) if(b!==except)b.setAttribute('aria-expanded',false)}
function mobile(state){toggle.setAttribute('aria-expanded',state);nav.classList.toggle('show',state);close()}
toggle.onclick=()=>mobile(!nav.classList.contains('show'));
for(const b of groups)b.onclick=()=>{close(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')};
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))mobile(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))mobile(false);else close(e.target.closest('.group')?.querySelector('button'))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=groups.find(x=>x.getAttribute('aria-expanded')==='true');if(b){close();b.focus()}else if(nav.classList.contains('show')){mobile(false);toggle.focus()}}});
function expand(){const d=document.getElementById(location.hash.slice(1));if(d?.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}}
expand();window.addEventListener('hashchange',expand);
// Reset an open menu on navigation, screen rotation or history restoration.
window.addEventListener('pageshow',()=>mobile(false));
matchMedia('(max-width:1060px)').addEventListener('change',()=>mobile(false));
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries) {
      if(!isIntersecting) continue;
      observer.unobserve(target);
      if(!target.matches(':focus-within,:target') && !target.querySelector(':target')) target.classList.add('reveal');
    }
  },{rootMargin:'0px 0px 28px 0px'});
  for(const el of document.querySelectorAll('.block>.wrap,.pillar,.edition>.wrap,aside>.wrap')) {
    if(el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
  }
}
const form=document.querySelector('form');
if(form){
const params=new URLSearchParams(location.search), f=form.elements, status=form.querySelector('output');
for(const s of form.querySelectorAll('select')){const p=params.get(s.name);if([...s.options].some(o=>o.value===p))s.value=p}
function draft(){
return {subject:f.type.selectedOptions[0].text+' — '+f.service.selectedOptions[0].text,body:'Dear Dr. Nacaya,\n\n'+f.message.value.trim()+'\n\n'+[f.person.value.trim(),f.org.value.trim(),f.reply.value.trim()].filter(Boolean).join('\n')}}
form.oninput=()=>status.textContent='';
form.onsubmit=e=>{e.preventDefault();const {subject,body}=draft();status.textContent='If your email app did not open, copy the inquiry and email nacayainsights@gmail.com.';location.href='mailto:nacayainsights@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)};
document.querySelector('#copy').onclick=async()=>{if(!form.reportValidity())return;const {subject,body}=draft(),txt=subject+'\n\n'+body;try{await navigator.clipboard.writeText(txt);status.textContent='Inquiry copied. Email it to nacayainsights@gmail.com.'}catch{status.textContent='Select and copy the text below.';let box=document.createElement('textarea');box.readOnly=true;box.value=txt;status.append(box);box.select()}};
}
