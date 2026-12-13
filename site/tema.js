// El tema se elige con el botón ◐ y se recuerda en este navegador. Sin una elección, oscuro.
(() => {
  const clave = 'bolsillo-tema';
  const raiz = document.documentElement;
  const aplicar = claro => {
    if (claro) raiz.dataset.theme = 'light';
    else delete raiz.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', claro ? '#ffffff' : '#000000');
  };
  let guardado = null;
  try { guardado = localStorage.getItem(clave); } catch { /* Sin almacenamiento queda oscuro. */ }
  aplicar(guardado === 'claro');
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('tema').onclick = () => {
      const claro = raiz.dataset.theme !== 'light';
      aplicar(claro);
      try { localStorage.setItem(clave, claro ? 'claro' : 'oscuro'); } catch { /* Vale hasta cerrar la pestaña. */ }
    };
  });
  addEventListener('storage', evento => {
    if (evento.key === clave) aplicar(evento.newValue === 'claro');
  });
})();
