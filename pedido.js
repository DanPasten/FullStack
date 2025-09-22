

document.addEventListener("DOMContentLoaded", () => {
    
    const contenedorProductoPedido = document.querySelector("#producto-pedido");
    const pedidoForm = document.getElementById('pedido-form');
    const telefonoInput = document.getElementById('telefono');

   
    function mostrarResumenProducto() {
        const params = new URLSearchParams(window.location.search);
        const productoId = params.get('id');
        const productoSeleccionado = productos.find(producto => producto.id === productoId);

        if (productoSeleccionado) {
            const div = document.createElement("div");
            div.classList.add("summary-card");
            div.innerHTML = `
                <img src="${productoSeleccionado.imagen}" alt="${productoSeleccionado.nombre}">
                <div class="summary-card-info">
                    <h4>${productoSeleccionado.nombre}</h4>
                    <p class="price">$${productoSeleccionado.precio.toLocaleString('es-CL')}</p>
                </div>
            `;
            contenedorProductoPedido.append(div);
        } else {
            contenedorProductoPedido.innerHTML = "<p>Error: No se ha podido cargar el producto seleccionado.</p>";
        }
    }

    // --- LÓGICA DE VALIDACIÓN DEL FORMULARIO ---
    pedidoForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Siempre prevenimos el envío para poder validarlo nosotros.

        const emailInput = document.getElementById('email');
        let errores = [];

        // 1. Validación del Teléfono
        // Usamos una expresión regular para verificar el formato: ^\+569 seguido de 8 dígitos \d{8}$
        if (!/^\+569\d{8}$/.test(telefonoInput.value)) {
            errores.push("El teléfono debe tener el formato +569 seguido de 8 dígitos (ej: +56912345678).");
        }

        // 2. Validación del Correo
        // Verificamos si el correo termina en .com O (||) si termina en .cl
        if (!emailInput.value.endsWith('.com') && !emailInput.value.endsWith('.cl')) {
            errores.push("El correo electrónico debe terminar en .com o .cl.");
        }

        // 3. Verificación de errores
        if (errores.length > 0) {
            // Si hay errores, los mostramos todos en una sola alerta.
            alert("Por favor, corrige los siguientes errores:\n\n" + errores.join("\n"));
        } else {
            // Si no hay errores, el formulario es válido.
            alert('¡Gracias por tu pedido! Nos pondremos en contacto contigo a la brevedad.');
            window.location.href = 'index.html'; // Redirigimos al inicio.
        }
    });

    // --- (EXTRA) LÓGICA PARA EVITAR BORRAR EL PREFIJO DEL TELÉFONO ---
    telefonoInput.addEventListener('input', () => {
        if (!telefonoInput.value.startsWith('+569')) {
            // Si el usuario borra el prefijo, lo volvemos a poner.
            telefonoInput.value = '+569';
        }
    });

    // Llamamos a la función principal para mostrar el producto.
    mostrarResumenProducto();
});