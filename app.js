const API_URL = "https://www.cc.puv.fi/~hmh/fed/fedApi/bikes/";
let bikes = [];

async function loadBikes() {
  const response = await fetch(API_URL);
  bikes = await response.json();
  renderBikes(bikes);
  initFilters();
  initBooking();
}

function initFilters() {
  document.getElementById("search").addEventListener("input", filterBikes);
  document.getElementById("typeFilter").addEventListener("change", filterBikes);
}

function filterBikes() {
  const term = document.getElementById("search").value.toLowerCase();
  const type = document.getElementById("typeFilter").value;

  const filtered = bikes.filter(b => {
    const matchesText =
      b.model.toLowerCase().includes(term) ||
      b.manuf.toLowerCase().includes(term);

    const matchesType = type ? b.details.toLowerCase().includes(type) : true;

    return matchesText && matchesType;
  });

  renderBikes(filtered);
}

function renderBikes(list) {
  const container = document.getElementById("bike-list");
  container.innerHTML = "";

  list.forEach(bike => {
    const card = document.createElement("div");
    card.className = "card";

    const imgUrl = bike.img_url;

    card.innerHTML = `
      <img src="${imgUrl}" alt="${bike.model}">
      <h3>${bike.model}</h3>
      <p>Valmistaja: ${bike.manuf}</p>
      <p>Vaihteet: ${bike.gear} (${bike.gear_manuf})</p>
      <p>Koko: ${bike.size}"</p>
      <button onclick="openBooking('${bike.model}')">Varaa</button>
    `;

    container.appendChild(card);
  });
}

function initBooking() {
  const modal = document.getElementById("bookingModal");
  const form = document.getElementById("bookingForm");
  const cancelBtn = document.getElementById("cancelBooking");

  cancelBtn.addEventListener("click", () => modal.style.display = "none");

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    alert(
      "Varaus vastaanotettu!\n\n" +
      `Pyörä: ${data.bike}\n` +
      `Nimi: ${data.customer}\n` +
      `Aika: ${data.start} - ${data.end}`
    );

    modal.style.display = "none";
    form.reset();
  });
}

function openBooking(bikeName) {
  document.getElementById("bikeInput").value = bikeName;
  document.getElementById("bookingModal").style.display = "flex";
}

loadBikes();
