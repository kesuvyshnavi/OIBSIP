const form = document.getElementById("form");
const input = document.getElementById("temp");
const unit = document.getElementById("unit");
const errorBox = document.getElementById("error");

function toCelsius(value, from) {
  if (from === "F") return (value - 32) * 5 / 9;
  if (from === "K") return value - 273.15;
  return value;
}

function showResults(celsius) {
  document.getElementById("outC").textContent = celsius.toFixed(2) + " °C";
  document.getElementById("outF").textContent = (celsius * 9 / 5 + 32).toFixed(2) + " °F";
  document.getElementById("outK").textContent = (celsius + 273.15).toFixed(2) + " K";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  showResults(toCelsius(parseFloat(input.value), unit.value));
});
