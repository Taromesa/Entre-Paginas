const formatoARS = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
});

function formatear(importe) {
    return formatoARS.format(importe);
}

function calcularTotales(subtotal) {
    let descuento = 0;
    if (subtotal >= 30000) {
        descuento = Math.round(subtotal * 0.10);
    }
    return {subtotal, descuento, total: subtotal - descuento};
}