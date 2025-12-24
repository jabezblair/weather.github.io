const apiKey = "481cfff6e45e9b57007a68955df9c91a"; // example


let unit = "metric"; // metric = °C, imperial = °F

async function getWeather(cityFromClick = null) {
  const cityInput = document.getElementById("city");
  const city = cityFromClick || cityInput.value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`
    );

    if (!res.ok) {
      alert("City not found");
      return;
    }

    const data = await res.json();

    // ✅ Update UI
    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText =
      Math.round(data.main.temp) + (unit === "metric" ? "°C" : "°F");

    document.getElementById("desc").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = data.main.humidity + "%";
    document.getElementById("wind").innerText = data.wind.speed + " km/h";
    document.getElementById("pressure").innerText = data.main.pressure + " hPa";

    // 🌤 Background
    setWeatherBackground(data.weather[0].main, data.weather[0].icon);

    // ⭐ Save city
    saveCity(data.name);

  } catch (err) {
    console.error(err);
    alert("Error fetching weather data");
  }
}
function setWeatherBackground(condition, icon) {
  const bg = document.getElementById("weather-bg");
  if (!bg) return;

  bg.className = "";

  const night = icon.includes("n");

  if (night) bg.classList.add("bg-night");
  else if (condition.includes("Clear")) bg.classList.add("bg-clear");
  else if (condition.includes("Cloud")) bg.classList.add("bg-clouds");
  else if (condition.includes("Rain") || condition.includes("Drizzle")) bg.classList.add("bg-rain");
  else if (condition.includes("Snow")) bg.classList.add("bg-snow");
  else if (condition.includes("Thunder")) bg.classList.add("bg-thunder");
  else bg.classList.add("bg-mist");
}
function toggleUnit() {
  unit = unit === "metric" ? "imperial" : "metric";
  const currentCity = document.getElementById("cityName").innerText;
  if (currentCity && currentCity !== "City Name") {
    getWeather(currentCity);
  }
}
function saveCity(city) {
  let cities = JSON.parse(localStorage.getItem("cities")) || [];

  if (!cities.includes(city)) {
    cities.push(city);
    localStorage.setItem("cities", JSON.stringify(cities));
    renderSavedCities();
  }
}

function renderSavedCities() {
  const cityList = document.getElementById("cityList");
  if (!cityList) return;

  cityList.innerHTML = "";

  const cities = JSON.parse(localStorage.getItem("cities")) || [];

  cities.forEach(city => {
    const span = document.createElement("span");
    span.className = "city-pill";
    span.innerText = city;
    span.onclick = () => getWeather(city);
    cityList.appendChild(span);
  });
}

// Load saved cities on page load
window.onload = () => {
  renderSavedCities();
};
