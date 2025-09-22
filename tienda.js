

document.addEventListener("DOMContentLoaded", () => {
    const contenedorProductos = document.querySelector("#shop-product-grid");
    const botonesFiltro = document.querySelectorAll(".filter-btn");

    function cargarProductos(productosAFiltrar) {
        contenedorProductos.innerHTML = "";
        
        if (!productosAFiltrar || productosAFiltrar.length === 0) {
            contenedorProductos.innerHTML = `<p class="empty-filter-message">No se encontraron productos que coincidan con tu filtro.</p>`;
            return;
        }

        productosAFiltrar.forEach(producto => {
            const div = document.createElement("div");
            div.classList.add("product-card");
            div.innerHTML = `
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p class="price">$${producto.precio.toLocaleString('es-CL')}</p>
                <a href="pedido.html?id=${producto.id}" class="btn btn-secondary">Lo Quiero</a>
            `;
            contenedorProductos.append(div);
        });
    }

    cargarProductos(productos);

    botonesFiltro.forEach(boton => {
        boton.addEventListener("click", (e) => {
            botonesFiltro.forEach(btn => btn.classList.remove("active"));
            e.currentTarget.classList.add("active");

            const filtro = e.currentTarget.dataset.filter;
            let productosFiltrados;

            if (filtro === "todos") {
                productosFiltrados = productos;
            } else if (filtro === "menos-de-35000") { 
                productosFiltrados = productos.filter(producto => producto.precio < 35000);
            } else if (filtro === "entre-35-y-45") { 
                productosFiltrados = productos.filter(producto => producto.precio >= 35000 && producto.precio <= 45000);
            } else if (filtro === "mas-de-45000") { 
                productosFiltrados = productos.filter(producto => producto.precio > 45000);
            }
            
            cargarProductos(productosFiltrados);
        });
    });
});