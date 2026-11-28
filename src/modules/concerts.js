import { concerts, statuses } from "../data/concerts.js";

const arrowIcon = `
  <svg class="icon" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 13 13 3M6 3h7v7" />
  </svg>
`;

const buildRow = (concert) => {
  const status = statuses[concert.status] ?? statuses.open;
  const action =
    concert.status === "sold"
      ? `<a class="link-arrow" href="#newsletter">Lista de espera ${arrowIcon}</a>`
      : `<a class="link-arrow" href="#entradas" data-show="${concert.artist} · ${concert.day} ${concert.month.toLowerCase()}">Entradas ${arrowIcon}</a>`;

  return `
    <tr>
      <td class="cell-date">
        <time class="concert-date" datetime="${concert.date}">
          ${concert.day} ${concert.month}
          <span>${concert.year}</span>
        </time>
      </td>
      <td class="cell-artist">
        <span class="concert-artist">${concert.artist}</span>
        <span class="concert-title">${concert.show}</span>
      </td>
      <td class="cell-genre"><span class="concert-genre">${concert.genre}</span></td>
      <td class="cell-time">
        <span class="concert-time">
          ${concert.time}
          <span>Puertas ${concert.doors}</span>
        </span>
      </td>
      <td class="cell-price"><span class="concert-price">${concert.price} €</span></td>
      <td class="cell-status">
        <span class="pill ${status.modifier}">${status.label}</span>
      </td>
      <td class="cell-action">${action}</td>
    </tr>
  `;
};

export function initConcerts() {
  const list = document.querySelector("[data-concert-list]");
  if (!list) return;

  list.innerHTML = concerts.map(buildRow).join("");
}
