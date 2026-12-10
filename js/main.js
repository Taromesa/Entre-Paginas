function pedirCantidad() {
  while (true) {
    const entrada = prompt("¿Cuántos ejemplares? Elegí entre 1 y 5.");
    
    if (entrada === null) return null;
    const cantidad = Number(entrada);

    if (Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 5) {
      return cantidad;
    }
    alert("Ingresá un número entero entre 1 y 5.");
  }
}

function simularCompra() {
  const precio = 12000;
  const cantidad = pedirCantidad();

  if (cantidad === null) return;
  const { subtotal, descuento, total } = calcularTotales(precio * cantidad);
  
  alert(`Subtotal: ${formatear(subtotal)}\nDescuento: ${formatear(descuento)}\nTotal: ${formatear(total)}`);
}

simularCompra();
