window.addEventListener('message', event => {
if(event.origin!==location.origin || event.data?.type!=='yopeso-reference-height')return;
const frame=[...document.querySelectorAll('iframe')].find(item=>item.contentWindow===event.source);
if(frame && Number.isFinite(event.data.height)) frame.style.height=`${event.data.height}px`;
});
// Keep this visual reference at its single, clean URL.
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
