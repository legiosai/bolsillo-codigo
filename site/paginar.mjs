// En una computadora, una lista que no entra en la ventana se pasa por páginas para que no haya que bajar.
const compu = matchMedia('(min-width: 900px)');
const MINIMO = 3;

// filas() devuelve las filas, bloque es lo que tiene que entrar sobre el pie y el control se agrega en donde.
export function paginador({filas, bloque, donde}) {
  const pie = document.querySelector('main > footer');
  let pagina = 0;
  const control = document.createElement('div');
  control.className = 'pager';
  control.hidden = true;
  const cuenta = document.createElement('span');
  const boton = (texto, nombre, paso) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = texto;
    b.setAttribute('aria-label', nombre);
    b.onclick = () => {
      pagina += paso;
      acomodar();
      if (b.disabled) (b === antes ? despues : antes).focus({preventScroll: true});
    };
    return b;
  };
  const antes = boton('‹', 'Productos anteriores', -1);
  const despues = boton('›', 'Productos siguientes', 1);
  control.append(cuenta, antes, despues);
  donde.append(control);

  const entra = () => bloque.getBoundingClientRect().bottom + scrollY <= innerHeight - pie.offsetHeight + 0.5;

  // Con una fila, muestra la página que la contiene.
  function acomodar(fila) {
    const todas = Array.from(filas());
    const foco = document.activeElement;
    for (const f of todas) f.hidden = false;
    control.hidden = true;
    if (!compu.matches || todas.length <= MINIMO || entra()) {
      pagina = 0;
      return;
    }
    control.hidden = false;
    let porPagina = todas.length;
    const ver = p => todas.forEach((f, i) => { f.hidden = i < p * porPagina || i >= (p + 1) * porPagina; });
    do {
      porPagina--;
      ver(0);
    } while (porPagina > MINIMO && !entra());
    const paginas = Math.ceil(todas.length / porPagina);
    if (todas.includes(fila)) pagina = Math.floor(todas.indexOf(fila) / porPagina);
    pagina = Math.max(0, Math.min(pagina, paginas - 1));
    ver(pagina);
    cuenta.textContent = (pagina * porPagina + 1) + '–' + Math.min(todas.length, (pagina + 1) * porPagina) + ' de ' + todas.length;
    antes.disabled = pagina === 0;
    despues.disabled = pagina === paginas - 1;
    // Medir oculta filas por un instante y eso le saca el foco a lo que tenían adentro.
    if (document.activeElement !== foco && foco?.isConnected) foco.focus({preventScroll: true});
  }

  addEventListener('resize', () => acomodar());
  document.fonts?.ready.then(() => acomodar());
  return acomodar;
}
