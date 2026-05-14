function agregarAlCarrito(nombre, precio) {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    window.location.href = "carrito.html";
}

function mostrarCarrito() {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let contenedor = document.getElementById("cart-items");

    let total = 0;

    if (!contenedor) return;

    contenedor.innerHTML = "";

    carrito.forEach((producto, index) => {

        total += producto.precio;

        contenedor.innerHTML += `
            <div class="cart-item">
                <p>${producto.nombre}</p>
                <p>$${producto.precio} MXN</p>
            </div>
        `;
    });

    document.getElementById("total").innerText =
        "Total: $" + total + " MXN";
}

function pagar() {

    alert("✅ Pago realizado con éxito");

    localStorage.removeItem("carrito");

    window.location.href = "producto.html";
}

mostrarCarrito();