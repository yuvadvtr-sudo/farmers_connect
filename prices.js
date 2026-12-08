const defaultPrices = {
  Tomato: 26,
  Onion: 30,
  Rice: 45,
  Potato: 22,
  Banana: 35
};

let prices;
try {
  prices = JSON.parse(localStorage.getItem("fcPrices")) || { ...defaultPrices };
} catch (e) {
  prices = { ...defaultPrices };
}

function savePrices() {
  try { localStorage.setItem("fcPrices", JSON.stringify(prices)); } catch (e) {}
}

function fillCrops(id) {
  const sel = document.getElementById(id);
  sel.innerHTML = "";
  for (const c in prices) {
    sel.innerHTML += `<option>${c}</option>`;
  }
}
