document.addEventListener('DOMContentLoaded', () => {
  function updateSubtotal(item) {
    const price = parseFloat(item.querySelector('.cart-item__price').textContent.replace('$', ''));
    const quantity = parseInt(item.querySelector('.quantity__value').textContent);
    const subtotal = price * quantity;
    item.querySelector('.cart-item__total').textContent = `$${subtotal.toFixed(2)}`;
  }

  function updateSummary() {
    const items = document.querySelectorAll('.cart-item');
    let subtotal = 0;
    let totalQty = 0;

    items.forEach(item => {
      const qty = parseInt(item.querySelector('.quantity__value').textContent);
      const itemTotal = parseFloat(item.querySelector('.cart-item__total').textContent.replace('$', ''));
      subtotal += itemTotal;
      totalQty += qty;
    });

    const taxRate = 0.02;
    const totalWithTax = subtotal * (1 + taxRate);

    document.getElementById('summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('summary-quantity').textContent = totalQty;
    document.getElementById('summary-total').textContent = `$${totalWithTax.toFixed(2)}`;
  }

  function generateWhatsAppMessage() {
    const items = document.querySelectorAll('.cart-item');
    let msg = '👋 Hola! Quiero realizar este pedido:\n';
    let total = 0;

    items.forEach(item => {
      const name = item.querySelector('.cart-item__name').textContent;
      const qty = item.querySelector('.quantity__value').textContent;
      const subtotal = parseFloat(item.querySelector('.cart-item__total').textContent.replace('$', ''));
      total += subtotal;
      msg += `- ${name} (${qty}x $${subtotal.toFixed(2)})\n`;
    });

    const taxRate = 0.02;
    const totalWithTax = total * (1 + taxRate);

    msg += `\n💰 *Total:* $${totalWithTax.toFixed(2)}\n📦 Por favor confírmame la disponibilidad.`;
    return encodeURIComponent(msg);
  }

  function attachItemEvents(item) {
    const btnMinus = item.querySelectorAll('.quantity__btn')[0];
    const btnPlus = item.querySelectorAll('.quantity__btn')[1];
    const quantitySpan = item.querySelector('.quantity__value');
    const btnRemove = item.querySelector('.cart-item__remove');

    btnPlus.addEventListener('click', () => {
      let qty = parseInt(quantitySpan.textContent);
      qty++;
      quantitySpan.textContent = qty;
      updateSubtotal(item);
      updateSummary();
    });

    btnMinus.addEventListener('click', () => {
      let qty = parseInt(quantitySpan.textContent);
      if (qty > 1) {
        qty--;
        quantitySpan.textContent = qty;
        updateSubtotal(item);
        updateSummary();
      }
    });

    btnRemove.addEventListener('click', () => {
      item.remove();
      updateSummary();
    });
  }

  function setupWhatsAppButton() {
    const btnSend = document.getElementById('send-whatsapp');
    btnSend.addEventListener('click', (e) => {
      e.preventDefault();
      const msg = generateWhatsAppMessage();
      window.open(`https://wa.me/593999999999?text=${msg}`, '_blank');
    });
  }

  document.querySelectorAll('.cart-item').forEach(item => {
    attachItemEvents(item);
    updateSubtotal(item);
  });

  updateSummary();
  setupWhatsAppButton();
});
