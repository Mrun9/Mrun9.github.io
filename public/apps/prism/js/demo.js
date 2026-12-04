const dialog = document.querySelector('#demo-dialog');

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

export function openDemo() {
  const existing = dialog.querySelector('.demo-video');
  if (existing) {
    const frameWrap = document.createElement('div');
    frameWrap.style.cssText = 'aspect-ratio:16/9;width:min(820px,88vw);background:#000;border-radius:10px;overflow:hidden;';
    frameWrap.innerHTML = '<iframe width="100%" height="100%" src="https://www.youtube.com/embed/sfdFqIs0DLA?autoplay=1" title="PRISM Demo" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    existing.replaceWith(frameWrap);
  }
  dialog.showModal();
}
