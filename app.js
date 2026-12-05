// Precio unitario y contacto de pedidos de Titi.
const UNIT_PRICE = 1500;
const WHATSAPP_NUMBER = "50688888888";

const quantityInput = document.querySelector("#quantity");
const totalOutput = document.querySelector("#total");
const storeFilter = document.querySelector("#store-filter");
const storeCards = document.querySelectorAll(".store-card");
const emptyMessage = document.querySelector("#store-empty");
const orderForm = document.querySelector("#order-form");

// Limita la cantidad y actualiza el total estimado.
function updateTotal() {
  const quantity = Math.min(99, Math.max(1, Number(quantityInput.value) || 1));
  quantityInput.value = quantity;
  totalOutput.textContent = `₡${(quantity * UNIT_PRICE).toLocaleString("es-CR")}`;
}

document.querySelector("#quantity-minus").addEventListener("click", () => {
  quantityInput.value = Number(quantityInput.value) - 1;
  updateTotal();
});

document.querySelector("#quantity-plus").addEventListener("click", () => {
  quantityInput.value = Number(quantityInput.value) + 1;
  updateTotal();
});

quantityInput.addEventListener("input", updateTotal);

// Filtra la lista de supermercados por nombre.
storeFilter.addEventListener("change", () => {
  let visibleCount = 0;
  storeCards.forEach((card) => {
    const visible = storeFilter.value === "todos" || card.dataset.store === storeFilter.value;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  emptyMessage.hidden = visibleCount > 0;
});

// Prepara la solicitud y abre WhatsApp para confirmarla, sin cobrar.
orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#customer-name").value.trim();
  const contact = document.querySelector("#customer-contact").value.trim();
  const quantity = Number(quantityInput.value);
  const fulfillment = document.querySelector("#fulfillment").value;
  const error = document.querySelector("#form-error");
  error.textContent = "";

  if (!name || !contact || !fulfillment || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    error.textContent = "Completa tus datos y revisa que la cantidad sea de 1 a 99 unidades.";
    return;
  }

  const total = (quantity * UNIT_PRICE).toLocaleString("es-CR");
  const message = [
    "Hola, quiero solicitar Titi (sin pago en línea).",
    `Nombre: ${name}`,
    `Contacto: ${contact}`,
    `Cantidad: ${quantity} unidad(es)`,
    `Total estimado: ₡${total}`,
    `Preferencia: ${fulfillment}`
  ].join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

updateTotal();
