const contactItem = nav.querySelector('.nav-contact');

const menuViewport = matchMedia('(max-width:1024px)');
const backdrop = document.createElement('div');
backdrop.className = 'menu-backdrop';
backdrop.setAttribute('aria-hidden', 'true');
toggle.closest('header').after(backdrop);
backdrop.addEventListener('click', () => {
  closeNavigation();
  toggle.focus({ preventScroll: true });
});
function syncContactStyle() {
  contactItem.classList.toggle('nav-contact', !menuViewport.matches);
}
syncContactStyle();
menuViewport.addEventListener('change', syncContactStyle);
menuViewport.addEventListener('change', closeNavigation);
let openingScroll = null;
toggle.addEventListener('click', () => {
  if (toggle.getAttribute('aria-expanded') === 'false') openingScroll = window.scrollY;
}, true);
new MutationObserver(() => {
  if (toggle.getAttribute('aria-expanded') === 'false' && openingScroll !== null) {
    window.scrollTo({ top: openingScroll, behavior: 'instant' });
    openingScroll = null;
  }
}).observe(toggle, { attributes: true, attributeFilter: ['aria-expanded'] });
if (new URLSearchParams(location.search).has('menu') && menuViewport.matches) toggle.click();

// Keep each desktop pointer centred beneath its own disclosure trigger.
function positionMenuPointers() {
  if (menuViewport.matches) return;
  disclosures.forEach(group => {
    const trigger = group.querySelector('.nav-disclosure-toggle');
    const panel = group.querySelector('.nav-submenu');
    if (trigger.getAttribute('aria-expanded') !== 'true') return;
    const target = trigger.getBoundingClientRect();
    if (panel.id === 'offers-submenu') {
      const container = panel.offsetParent.getBoundingClientRect();
      panel.style.setProperty('--offers-menu-top', `${target.bottom - container.top + 12}px`);
    }
    const surface = panel.getBoundingClientRect();
    panel.style.setProperty('--menu-pointer-x', `${target.left + target.width / 2 - surface.left}px`);
  });
}
const pointerObserver = new MutationObserver(positionMenuPointers);
disclosures.forEach(group => pointerObserver.observe(group.querySelector('.nav-disclosure-toggle'), {attributes:true, attributeFilter:['aria-expanded']}));
new ResizeObserver(positionMenuPointers).observe(toggle.closest('header'));
window.addEventListener('resize', positionMenuPointers);
