// Muestra un apartado a la vez según la dirección (#carta, #nosotros...). Así cada uno tiene su enlace y el botón Atrás funciona.
const apartados = [...document.querySelectorAll('.apartado')];
const titulo = document.title, riel = document.querySelector('.riel');
// La rayita del menú se desliza hasta el apartado abierto.
function marcar() {
  const a = document.querySelector('nav a[aria-current]');
  if (a) riel.style.cssText = `width:${a.offsetWidth}px;transform:translateX(${a.offsetLeft}px)`;
}
function abrir() {
  const id = location.hash.slice(1) || 'inicio';
  const este = apartados.find(a => a.id === id);
  if (!este) return; // por ejemplo #contenido, el enlace para saltar el menú
  const antes = apartados.findIndex(a => a.classList.contains('activo')), ahora = apartados.indexOf(este);
  document.documentElement.style.setProperty('--lado', Math.sign(ahora - antes) * 24 + 'px');
  for (const a of apartados) a.classList.toggle('activo', a === este);
  for (const a of document.querySelectorAll('nav a')) a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  marcar();
  document.title = id === 'inicio' ? titulo : este.querySelector('h1').textContent + ' · Café al Cubo';
  scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', () => document.startViewTransition ? document.startViewTransition(abrir).ready.catch(() => {}) : abrir());
abrir();
addEventListener('resize', marcar);
document.fonts?.ready.then(marcar);
// Con la portada ya cargada se adelantan las fotos de los otros apartados, para que no aparezcan de golpe al entrar.
addEventListener('load', () => { if (!navigator.connection?.saveData) for (const i of document.querySelectorAll('.cabeza>img')) { i.fetchPriority = 'low'; i.loading = 'eager'; } });
