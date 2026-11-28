import { concerts } from "../data/concerts.js";

const SITE = "https://sonoraclub.es";

const lastSundayUTC = (year, month) => {
  const lastDay = new Date(Date.UTC(year, month, 31));
  return Date.UTC(year, month, 31 - lastDay.getUTCDay(), 1);
};

const zoneOffset = (instant) => {
  const year = instant.getUTCFullYear();
  const summerStart = lastSundayUTC(year, 2);
  const summerEnd = lastSundayUTC(year, 9);
  return instant.getTime() >= summerStart && instant.getTime() < summerEnd ? "+02:00" : "+01:00";
};

const toDateTime = (date, time) => {
  const [hours, minutes] = time.split(":").map(Number);
  const wallClock = new Date(
    Date.UTC(
      Number(date.slice(0, 4)),
      Number(date.slice(5, 7)) - 1,
      Number(date.slice(8, 10)),
      hours,
      minutes
    )
  );

  return `${date}T${time}:00${zoneOffset(wallClock)}`;
};

const buildEvent = (concert, index) => ({
  "@type": "ListItem",
  position: index + 1,
  item: {
    "@type": "MusicEvent",
    "@id": `${SITE}/#concierto-${concert.date}`,
    name: `${concert.artist} — ${concert.show}`,
    startDate: toDateTime(concert.date, concert.time),
    doorTime: toDateTime(concert.date, concert.doors),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@id": `${SITE}/#venue` },
    offers: {
      "@type": "Offer",
      price: concert.price.toFixed(2),
      priceCurrency: "EUR",
      availability:
        concert.status === "sold"
          ? "https://schema.org/SoldOut"
          : concert.status === "last"
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/InStock",
      url: `${SITE}/#entradas`,
    },
  },
});

export function initStructuredData() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Próximos conciertos de Sonora Club",
    numberOfItems: concerts.length,
    itemListElement: concerts.map(buildEvent),
  };

  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(payload, null, 2);
  document.head.append(script);
}
