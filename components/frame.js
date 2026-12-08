(() => {
if (window.parent === window) return;
const style=document.createElement('style');style.textContent='footer,.site-shell>header,body>header,.hero,.internal-hero,.skip-link{display:none!important}.intro-area{min-height:0!important}.site-shell{padding-top:0!important}html{overflow:clip!important;scrollbar-gutter:auto!important}dialog{margin-block-start:var(--reference-dialog-top)!important;margin-block-end:0!important;max-height:calc(var(--reference-vh)*90)!important}';document.head.append(style);
const setViewport = () => document.documentElement.style.setProperty('--reference-vh', `${parent.innerHeight / 100}px`);
const positionDialog=()=>{const frame=window.frameElement;const top=Math.max(16,-frame.getBoundingClientRect().top+parent.innerHeight*.18);document.documentElement.style.setProperty('--reference-dialog-top',top+'px')};
positionDialog();parent.addEventListener('scroll',positionDialog,{passive:true});
window.scrollBy=(options,y)=>parent.scrollBy(typeof options==='object'?options:{left:options,top:y});
document.addEventListener('click',event=>{const link=event.target.closest('a[href]');if(!link)return;const url=new URL(link.href);if(url.pathname===location.pathname && url.hash){const target=document.getElementById(decodeURIComponent(url.hash.slice(1)));if(target){event.preventDefault();parent.scrollTo({top:parent.scrollY+frameElement.getBoundingClientRect().top+target.getBoundingClientRect().top,behavior:'smooth'})}}else if(!link.hasAttribute('data-dest')){link.target='_blank';link.rel='noopener'} });
setViewport(); parent.addEventListener('resize', setViewport);
const report = () => parent.postMessage({type:'yopeso-reference-height',height:Math.ceil(document.body.getBoundingClientRect().height)},location.origin);
new ResizeObserver(report).observe(document.body);
window.addEventListener('load',report);document.fonts.ready.then(report);
})();