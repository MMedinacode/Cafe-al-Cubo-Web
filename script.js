// Si el panel responde, manda su carta; si no, se usa esta.
const MENU = window.DATOS?.menu || {
 "0": {
  "label": "Pastelería propia",
  "items": [
   {
    "n": "Canelé",
    "d": "Receta de la casa",
    "p": 2500,
    "img": "cubo-caneles.webp"
   },
   {
    "n": "Galleta pie de limón",
    "d": "",
    "p": 2700
   },
   {
    "n": "Galleta",
    "d": "",
    "p": 2500
   }
  ]
 },
 "1": {
  "label": "Café y bebidas",
  "items": [
   {
    "n": "Capuchino",
    "d": "",
    "p": 0,
    "img": "cubo-latte-art.webp"
   },
   {
    "n": "Matcha",
    "d": "",
    "p": 0,
    "img": "cubo-matcha.webp"
   },
   {
    "n": "Café frío",
    "d": "",
    "p": 0,
    "img": "cubo-coldbrew-brownie.webp"
   },
   {
    "n": "Flat white",
    "d": "",
    "p": 0
   },
   {
    "n": "Tés e infusiones",
    "d": "",
    "p": 0
   },
   {
    "n": "Jugo embotellado",
    "d": "",
    "p": 2800
   }
  ]
 },
 "2": {
  "label": "Salado",
  "items": [
   {
    "n": "Tostadas con palta",
    "d": "",
    "p": 0,
    "img": "cubo-tostadas-palta.webp"
   },
   {
    "n": "Planchado",
    "d": "Sándwich prensado",
    "p": 0
   }
  ]
 }
};
const crear = (tag, clase, texto) => { const e = document.createElement(tag); e.className = clase; if (texto) e.textContent = texto; return e; };
// Las fotos propias tienen versión liviana (.webp) y una chica para la lista; las que sube el dueño vienen con su enlace completo.
const ponerFoto = (im, f, carpeta = '') => {
  im.alt = ''; im.loading = 'lazy';
  if (/^https?:/.test(f)) { im.src = f; return; }
  im.onerror = () => { im.onerror = null; im.src = 'fotos/' + f; };
  im.src = 'fotos/' + carpeta + f.replace(/\.jpe?g$/, '.webp');
};
const precio = p => p ? '$' + p.toLocaleString('es-CL') : 'Consultar';
for (const c of Object.values(MENU)) {
  const ul = crear('ul', 'productos');
  for (const i of c.items) {
    const li = crear('li', i.img ? 'menu-item' : 'menu-item sin-foto');
    if (i.img) {
      const im = crear('img', '');
      ponerFoto(im, i.img, 'mini/'); im.width = im.height = 88;
      li.append(im);
    }
    const t = crear('div', ''); t.append(crear('h3', 'name', i.n)); if (i.d) t.append(crear('p', 'desc', i.d));
    li.append(t, crear('span', 'price', precio(i.p)));
    ul.append(li);
  }
  document.getElementById('lista').append(crear('h2', '', c.label), ul);
}
// Portada: el primer producto con foto de cada categoría y luego los que sigan. Tres van en la barra y tres abajo. Salen de la carta, así el precio nunca queda distinto.
const conFoto = Object.values(MENU).map(c => c.items.filter(i => i.img));
const todos = Object.values(MENU).map(c => c.items);
const elegidos = [...conFoto.map(l => l[0]), ...conFoto.flatMap(l => l.slice(1)), ...todos.map(l => l[0]), ...todos.flat()].filter((i, n, todos) => i && todos.indexOf(i) === n);
for (const i of elegidos.slice(0, 3)) {
  const li = crear('li', ''); li.append(crear('span', '', i.n)); if (i.p) li.append(crear('span', 'price', precio(i.p)));
  document.getElementById('barra').append(li);
}
for (const i of elegidos.slice(3, 6).filter(i => i.img)) {
  const li = crear('li', ''), a = crear('a', ''), im = crear('img', '');
  a.href = '#carta'; ponerFoto(im, i.img);
  a.append(im, crear('span', 'name', i.n), crear('span', 'price', precio(i.p)));
  li.append(a);
  document.getElementById('destacados').append(li);
}
if (!document.querySelector('#destacados li')) document.getElementById('destacados').closest('.bloque').hidden = true;
if (document.documentElement.classList.contains('anda')) {
  // Los bloques suben suave la primera vez que se ven, uno tras otro dentro de su grupo.
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
  for (const e of document.querySelectorAll('.salida .titular,.destacados li,.par>*,.velo h2,.cuidados>div,.galeria img,#lista h2,.menu-item,.resenas figure')) {
    e.style.setProperty('--i', [...e.parentNode.children].indexOf(e) % 4);
    e.classList.add('sube'); io.observe(e);
  }
  // El recorrido lo mueve el navegador. Los que aún no saben (iPhone antes de iOS 26, Firefox) lo reciben desde aquí.
  if (!CSS.supports('animation-timeline: view()')) {
    const camino = document.querySelector('.camino'), escenario = camino.firstElementChild;
    const avanzar = () => camino.style.setProperty('--p', Math.min(1, Math.max(0, scrollY / (camino.offsetHeight - escenario.offsetHeight || 1))));
    addEventListener('scroll', avanzar, { passive: true }); avanzar();
  }
}
