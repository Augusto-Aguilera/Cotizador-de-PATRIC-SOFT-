function addItem() {
    const container = document.getElementById('items-container');
    const div = document.createElement('div');
    div.className = 'item-row';
    div.innerHTML = `
        <input type="text" class="item-desc" placeholder="Descripción del servicio">
        <input type="number" class="item-price" placeholder="Precio $" oninput="calcularTotal()">
    `;
    container.appendChild(div);
}

function calcularTotal() {
    let total = 0;
    const prices = document.querySelectorAll('.item-price');
    prices.forEach(p => {
        total += Number(p.value) || 0;
    });
    document.getElementById('total-display').innerText = `$${total.toLocaleString('es-AR')}`;
}

function enviarPresupuesto() {
    const business = document.getElementById('client-business').value;
    const phone = document.getElementById('client-phone').value;
    const descriptions = document.querySelectorAll('.item-desc');
    const prices = document.querySelectorAll('.item-price');
    
    if(!business || !phone) {
        alert("Completá el nombre del cliente y su WhatsApp.");
        return;
    }

    let mensaje = `📄 *PRESUPUESTO PROFESIONAL*\n`;
    mensaje += `*EMITE:* PATRIC SOFT ®\n`;
    mensaje += `*CLIENTE:* ${business}\n`;
    mensaje += `--------------------------------------\n\n`;

    let totalTotal = 0;
    let hayItems = false;

    descriptions.forEach((desc, index) => {
        if(desc.value.trim() !== "") {
            const precio = Number(prices[index].value) || 0;
            mensaje += `▪️ ${desc.value}: *$${precio.toLocaleString('es-AR')}*\n`;
            totalTotal += precio;
            hayItems = true;
        }
    });

    if(!hayItems) {
        alert("Agregá al menos un ítem.");
        return;
    }

    mensaje += `\n--------------------------------------\n`;
    mensaje += `💰 *TOTAL FINAL: $${totalTotal.toLocaleString('es-AR')}*\n`;
    mensaje += `--------------------------------------\n\n`;
    mensaje += `✅ Presupuesto válido por 10 días.\n`;
    mensaje += `📩 Quedamos a su disposición.`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`, '_blank');
}