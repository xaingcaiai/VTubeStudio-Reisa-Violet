const viewer = document.querySelector('dialog');
const large = viewer.querySelector('img');
if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('.figure').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      large.src = link.href;
      large.alt = link.querySelector('img').alt;
      viewer.className = link.closest('article').id;
      viewer.showModal();
    });
  });
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
const update = document.getElementById('upgrade');
function openSection() {
  const panel = document.getElementById(location.hash.slice(1));
  if (panel?.tagName !== 'DETAILS') return;
  panel.open = true;
  requestAnimationFrame(() => panel.scrollIntoView({block: 'center'}));
}
document.querySelector('.upgrade').addEventListener('click', () => { update.open = true; });
window.addEventListener('hashchange', openSection);
openSection();

const preview = document.querySelector('#preview video');
document.querySelector('.watch').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  preview.play().catch(() => { /* The native controls remain available. */ });
});
if ('IntersectionObserver' in window) {
  const visibility = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && !document.pictureInPictureElement && !document.fullscreenElement) preview.pause();
  });
  visibility.observe(preview);
}
