const API_URL = "https://www.cc.puv.fi/~hmh/fed/fedApi/bikes/";
let bikes = [];

async function loadBikes() {
  const response = await fetch(API_URL);
  bikes = await response.json();
  renderBikes(bikes);
  initFilters();
  initBooking();
  populateBikeSelect(bikes);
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

    card.innerHTML = `
      <img src="${bike.img_url}" alt="${bike.model}">
      <h3>${bike.model}</h3>

      <p><strong>Merkki:</strong> ${bike.manuf}</p>
      <p><strong>Vaihteiden määrä:</strong> ${bike.gear} (${bike.gear_manuf})</p>
      <p><strong>Koko:</strong> ${bike.size}"</p>
      <p><strong>Kuvaus:</strong> ${bike.details}</p>

      <button onclick="openBooking('${bike.model}')">Varaa</button>
    `;

    container.appendChild(card);
  });
}

function initBooking() {
  const modal = document.getElementById("bookingModal");
  const form = document.getElementById("bookingForm");
  const cancelBtn = document.getElementById("cancelBooking");

  cancelBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    setTimeout(() => modal.style.display = "none", 200);
    document.body.style.overflow = "auto";
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.remove("show");
      setTimeout(() => modal.style.display = "none", 200);
      document.body.style.overflow = "auto";
    }
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    alert(
      "Varaus vastaanotettu!\n\n" +
      `Pyörä: ${data.bike}\n` +
      `Nimi: ${data.customer}\n` +
      `Sähköposti: ${data.email}\n` +
      `Puhelinnumero: ${data.phone}\n` +
      `Paikkakunta: ${data.location}\n` +
      `Aika: ${data.start} - ${data.end}`
    );

    modal.classList.remove("show");
    setTimeout(() => modal.style.display = "none", 200);
    document.body.style.overflow = "auto";

    form.reset();
  });
}

function openBooking(bikeName) {
  const modal = document.getElementById("bookingModal");
  const select = document.getElementById("bikeSelect");

  select.value = bikeName;

  modal.style.display = "flex";
  modal.classList.add("show");

  document.body.style.overflow = "hidden";
}

function populateBikeSelect(bikes) {
  const select = document.getElementById("bikeSelect");
  select.innerHTML = "";

  bikes.forEach(bike => {
    const option = document.createElement("option");
    option.value = bike.model;
    option.textContent = bike.model;
    select.appendChild(option);
  });
}

loadBikes();
