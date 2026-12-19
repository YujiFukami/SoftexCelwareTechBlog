function switchTab(name) {
  document.querySelectorAll('.tab').forEach(s => { s.hidden = s.id !== name; });
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === name));
}
document.querySelectorAll('nav button').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
switchTab('viewer');

document.getElementById('file-input').addEventListener('change', e => {
  const f = e.target.files[0];
  if (f) document.getElementById('preview').src = URL.createObjectURL(f);
});

const handle = document.getElementById('resize-handle');
const topPane = document.getElementById('top');
let startY = 0, startH = 0, dragging = false;
handle.addEventListener('pointerdown', e => {
  dragging = true; startY = e.clientY; startH = topPane.offsetHeight;
  try { handle.setPointerCapture(e.pointerId); } catch {}
});
handle.addEventListener('pointermove', e => {
  if (dragging) topPane.style.height = Math.max(40, startH + e.clientY - startY) + 'px';
});
handle.addEventListener('pointerup', () => { dragging = false; });
