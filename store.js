// --- CONTROL DEL BUSCADOR ---
function abrirBuscador() {
    document.getElementById('search-modal').style.display = 'flex';
    document.getElementById('input-busqueda').focus();
}

function cerrarBuscador() {
    document.getElementById('search-modal').style.display = 'none';
}

// --- LÓGICA DE FILTRADO ---
function filtrarProductos() {
    let input = document.getElementById('input-busqueda').value.toLowerCase();
    let productos = document.querySelectorAll('.tarjeta-producto');
    productos.forEach(producto => {
        let nombre = producto.getAttribute('data-nombre').toLowerCase();
        producto.style.display = nombre.includes(input) ? 'block' : 'none';
    });
}

function filtrarPorCategoria(categoria) {
    let productos = document.querySelectorAll('.tarjeta-producto');
    productos.forEach(producto => {
        producto.style.display = (producto.getAttribute('data-categoria') === categoria) ? 'block' : 'none';
    });
    document.querySelector('.seccion-productos').scrollIntoView({ behavior: 'smooth' });
}

function moverCarrusel(direccion) {
    const carrusel = document.getElementById('carrusel-productos');
    carrusel.scrollBy({ left: 260 * direccion, behavior: 'smooth' });
}

document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") cerrarBuscador();
});
