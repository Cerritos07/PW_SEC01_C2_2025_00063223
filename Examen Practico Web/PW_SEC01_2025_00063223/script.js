/* ============================================================
   Funciones JS solicitadas en la Parte II del examen
   ============================================================ */

/**
 * 1) Cambiar el título principal.
 *    - Pide al usuario un nuevo texto (prompt) para cumplir con "cambiar el título".
 *    - Si se deja vacío o se cancela, no se cambia nada.
 */
function cambiarTitulo(){
  const titulo = document.getElementById('titulo-principal');
  const nuevo = window.prompt('Escribe el nuevo título:', titulo.textContent);
  if (nuevo && nuevo.trim().length > 0){
    titulo.textContent = nuevo.trim();
    document.title = nuevo.trim(); // también cambiamos el <title> del documento
  }
}

/**
 * 2) Cambiar color del subtítulo "Descripción del libro" y del texto debajo
 *    - Alterna una clase en toda la sección de descripción
 *    - Con esto cambiamos el color del <h2> y de sus <p> al mismo tiempo
 */
function cambiarColorDescripcion(){
  const seccion = document.getElementById('descripcion');
  seccion.classList.toggle('color-alt'); // CSS se encarga de los colores
}

/**
 * 3) Agregar una imagen debajo de "Datos del libro"
 *    - Pide una URL (puede ser local usando ruta relativa o absoluta, o una URL externa)
 *    - Si ya existe imagen, la reemplaza para no duplicar
 */
function agregarImagen(){
  const cont = document.getElementById('imagen-contenedor');
  const url = window.prompt('Pega la URL de la imagen (puede ser local o externa):',
                            'https://upload.wikimedia.org/wikipedia/commons/3/38/HTML5_Badge.svg');
  if (!url) return;

  let img = cont.querySelector('img');
  if (!img){
    img = document.createElement('img');
    img.alt = 'Imagen relacionada con el libro';
    cont.appendChild(img);
  }
  img.src = url.trim();
}

/**
 * 4) Ordenar columnas de “Contenido del libro” en filas una debajo de otra
 *    - Alterna la clase .stack para pasar de 3 columnas a 1 columna
 */
function ordenarContenido(){
  const grid = document.getElementById('contenido-libro');
  grid.classList.toggle('stack');
}
