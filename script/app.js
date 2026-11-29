// JavaScript Document

// Validar numero entero positivo
function validar(dato) {
    if (Number.isInteger(dato) && dato > 0) {
        return true;
    }
    return false;
}

// Ingresar un numero entero positivo
function ingresarNumero(mensaje) {
    let numeroValido = false;
    let dato = 0;

    do {
        dato = Number(prompt(mensaje));
        numeroValido = validar(dato);

        if (!numeroValido) {
            alert("Dato no válido. Ingrese nuevamente");
        }
    } while (!numeroValido);

    return dato;
}

// Agregar productos a la lista
function agregarProducto(nombre, precio, cantidad) {
    let posicion = listaProductos.findIndex(
        producto => producto.nombre === nombre
    );

    if (posicion == -1) {
        listaProductos.push({
            nombre: nombre,
            precio: precio,
            cantidad: cantidad
        });
    } else {
        listaProductos[posicion].cantidad += cantidad;
    }
}

// Variables principales
let opcion = 0;
let cantidad = 0;
let subtotal = 0;
let descuento = 0;
let total = 0;

let catalogo = [
    { nombre: "Laptop", precio: 650 },
    { nombre: "Mouse", precio: 15 },
    { nombre: "Teclado", precio: 25 },
];

let listaProductos = [];
let producto = null;

// Alerta de bienvenida
let nombre = prompt("Ingrese su nombre");
if (!nombre || nombre.trim() === "") {
    nombre = "Cliente";
} else {
    nombre = nombre.trim();
}

let iniciar = confirm(
    "Bienvenido, " + nombre + ". ¿Desea iniciar una cotización?"
);

if (iniciar) {
    let continuar = false;

    do {
        let opcValida = false;

        // Mostrar catálogo
        let menu = "Seleccione un producto:\n" +
            "1. Laptop - $650\n" +
            "2. Mouse - $15\n" +
            "3. Teclado - $25\n";

        // Validar opción
        while (!opcValida) {
            opcion = Number(prompt(menu));

            if (validar(opcion) && opcion <= catalogo.length) {
                opcValida = true;
                producto = catalogo[opcion - 1];
            } else {
                alert("Opción no válida. Intente nuevamente.");
            }
        }

        // Agregar producto a lista
        cantidad = ingresarNumero("Ingrese la cantidad de " + producto.nombre + " que desea cotizar:");
        agregarProducto(
            producto.nombre,
            producto.precio,
            cantidad
        );

        // Subtotal y descuento para mas de 3 unidades
        let montoProducto = producto.precio * cantidad;
        let descProducto = cantidad >= 3 ? montoProducto * 0.10 : 0;

        subtotal += montoProducto;
        descuento += descProducto;

        continuar = confirm(
            "¿Desea añadir más productos a la cotización?"
        );

    } while (continuar);

    total = subtotal - descuento;

    // Resumen de cotizacion por alert
    let resumen = "RESUMEN DE COTIZACIÓN\n" +
        "Cliente: " + nombre + "\n" +
        "Productos cotizados:\n";

    listaProductos.forEach(item => {
        resumen += "- " + item.nombre + ": " + item.cantidad + " x $" + item.precio + "\n";
    });

    resumen += "\nSubtotal: $" + subtotal.toFixed(2);
    resumen += "\nDescuento: -$" + descuento.toFixed(2);
    resumen += "\nTotal: $" + total.toFixed(2);
    alert(resumen);

    // Detalle por consola
    let detalle = "DETALLE DE COTIZACIÓN\n" +
        "Cliente: " + nombre + "\n" +
        "Productos cotizados:\n";

    listaProductos.forEach(item => {
        let montoUnitario= item.precio * item.cantidad;
        let descUnitario = item.cantidad >= 3 ? montoUnitario * 0.10 : 0;
        let totalUnitario = montoUnitario - descUnitario;

        detalle += "- Ítem: " + item.nombre +
            " | Cantidad: " + item.cantidad +
            " | Precio unit.: $" + item.precio.toFixed(2) +
            " | Subtotal ítem: $" + montoUnitario.toFixed(2) +
            " | Desc.: -$" + descUnitario.toFixed(2) +
            " | Total ítem: $" + totalUnitario.toFixed(2) + "\n";
    });

    detalle += "\nSubtotal general: $" + subtotal.toFixed(2);
    detalle += "\nDescuento total: -$" + descuento.toFixed(2);
    detalle += "\nTotal a pagar: $" + total.toFixed(2);
    console.log(detalle);
} else {
    alert("Cotización cancelada.");
}