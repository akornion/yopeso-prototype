window.addEventListener('message', event => {
if(event.origin!==location.origin)return;
const frame=[...document.querySelectorAll('iframe')].find(item=>item.contentWindow===event.source);
if(!frame)return;
if(event.data?.type==='yopeso-reference-height' && Number.isFinite(event.data.height)) frame.style.height=`${event.data.height}px`;
if(event.data?.type==='yopeso-reference-sections'){
const nav=document.createElement('nav');nav.className='section-index';nav.setAttribute('aria-label',frame.title);
for(const section of event.data.sections){const a=document.createElement('a');a.textContent=section.label;a.href='#'+frame.parentElement.id+'--'+section.id;a.addEventListener('click',e=>{e.preventDefault();const el=frame.contentDocument.getElementById(section.id);if(el)window.scrollTo({top:window.scrollY+frame.getBoundingClientRect().top+el.getBoundingClientRect().top,behavior:'instant'})});nav.append(a)}
frame.before(nav);
}
});