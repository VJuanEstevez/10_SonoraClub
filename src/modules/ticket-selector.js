import { createTicketState } from "./ticket-state.js";

export function initTicketSelector() {
  const form = document.querySelector("[data-ticket-form]");
  if (!form) return;

  const zoneInputs = [...form.querySelectorAll('input[name="zone"]')];
  const quantity = form.querySelector("[data-quantity]");
  const decrease = form.querySelector("[data-quantity-decrease]");
  const increase = form.querySelector("[data-quantity-increase]");
  const summaryZone = form.querySelector("[data-summary-zone]");
  const summaryQuantity = form.querySelector("[data-summary-quantity]");
  const totalOutput = form.querySelector("[data-total]");
  const status = form.querySelector("[data-ticket-status]");
  const mapZones = [...document.querySelectorAll(".venue-map__group")];
  const showTitle = document.querySelector("[data-ticket-show]");

  if (!zoneInputs.length || !quantity || !summaryZone || !totalOutput) return;

  const state = createTicketState(zoneInputs, quantity);
  const hideStatus = () => {
    if (status) status.hidden = true;
  };

  const paint = (value) => {
    const zone = state.getZone();
    const price = Number(zone.dataset.zonePrice) || 0;

    summaryZone.textContent = zone.dataset.zoneName || "";
    if (summaryQuantity) summaryQuantity.textContent = String(value);
    totalOutput.textContent = state.format(price * value);

    if (decrease) decrease.disabled = value <= state.min;
    if (increase) increase.disabled = value >= state.max;

    for (const group of mapZones) {
      const active = group.dataset.zone === zone.value;
      group.classList.toggle("is-active", active);
      group.setAttribute("aria-pressed", String(active));
    }
  };

  const update = () => paint(state.setQuantity(quantity.value));

  quantity.addEventListener("input", () => {
    const value = Number(quantity.value);
    if (Number.isFinite(value) && value >= state.min && value <= state.max) {
      paint(Math.trunc(value));
      hideStatus();
    }
  });
  quantity.addEventListener("change", update);
  quantity.addEventListener("blur", update);

  decrease?.addEventListener("click", () => {
    state.setQuantity(Number(quantity.value) - 1);
    update();
    hideStatus();
  });

  increase?.addEventListener("click", () => {
    state.setQuantity(Number(quantity.value) + 1);
    update();
    hideStatus();
  });

  for (const input of zoneInputs) {
    input.addEventListener("change", () => {
      update();
      hideStatus();
    });
  }

  for (const group of mapZones) {
    const selectZone = () => {
      if (!state.setZone(group.dataset.zone)) return;
      update();
      hideStatus();
    };

    group.addEventListener("click", selectZone);
    group.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      selectZone();
    });
  }

  for (const link of document.querySelectorAll("[data-show]")) {
    link.addEventListener("click", () => {
      if (showTitle) showTitle.textContent = link.dataset.show;
      hideStatus();
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = state.setQuantity(quantity.value);
    const zone = state.getZone();
    const total = (Number(zone.dataset.zonePrice) || 0) * value;
    const reference = `SC-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const tickets = value === 1 ? "entrada" : "entradas";

    update();
    if (!status) return;
    status.textContent = `Reserva simulada ${reference}: ${value} ${tickets} en ${zone.dataset.zoneName} · ${state.format(total)}. Te llevaría al pago seguro.`;
    status.hidden = false;
  });

  update();
}
