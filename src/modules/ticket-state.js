const currency = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export function createTicketState(zoneInputs, quantityInput) {
  const min = Number(quantityInput.min) || 1;
  const max = Number(quantityInput.max) || 6;

  const clamp = (value) =>
    Math.min(max, Math.max(min, Number.isNaN(value) ? min : value));

  let quantity = clamp(Number.parseInt(quantityInput.value, 10));

  const getZone = () => zoneInputs.find((input) => input.checked) ?? zoneInputs[0];

  const setQuantity = (value) => {
    quantity = clamp(Number.parseInt(value, 10));
    quantityInput.value = String(quantity);
    return quantity;
  };

  const setZone = (value) => {
    const input = zoneInputs.find((item) => item.value === value);
    if (!input || input.checked) return false;
    input.checked = true;
    return true;
  };

  return {
    min,
    max,
    getZone,
    getQuantity: () => quantity,
    setQuantity,
    setZone,
    format: (value) => currency.format(value),
  };
}
