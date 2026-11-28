export function initStickyCta() {
  const bar = document.querySelector("[data-sticky-cta]");
  const hero = document.querySelector("#inicio");
  const tickets = document.querySelector("#entradas");
  if (!bar || !hero || !tickets) return;

  let frame = 0;

  const update = () => {
    const pastHero = hero.getBoundingClientRect().bottom <= 0;
    const beforeTickets = tickets.getBoundingClientRect().top > window.innerHeight * 0.35;
    bar.hidden = !(pastHero && beforeTickets);
    frame = 0;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    },
    { passive: true }
  );

  window.addEventListener("resize", update, { passive: true });
  update();
}
