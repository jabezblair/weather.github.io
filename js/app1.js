const apiKey = "YOUR_API_KEY";

async function getWeather(){
  const city = document.getElementById("city").value;
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
  );
  const data = await res.json();
  const condition = data.weather[0].main;
  const icon = data.weather[0].icon;
  setWeatherBackground(condition, icon);
  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = Math.round(data.main.temp)+"°C";
  document.getElementById("desc").innerText = data.weather[0].main;
  document.getElementById("humidity").innerText = "💧 "+data.main.humidity+"%";
  document.getElementById("wind").innerText = "🌬 "+data.wind.speed+" km/h";

  setAnimation(data.weather[0].main);
  setWeatherBackground(
    data.weather[0].main,
    data.weather[0].icon
  );

}

function setAnimation(type){
  const anim = document.getElementById("weather-animation");
  anim.className="";
  if(type.includes("Rain")) anim.classList.add("rain");
  if(type.includes("Snow")) anim.classList.add("snow");
}
function setWeatherBackground(condition, icon) {
  const bg = document.getElementById("weather-bg");
  bg.className = ""; // reset

  const isNight = icon.includes("n");

  if (isNight) {
    bg.classList.add("bg-night");
    return;
  }

  if (condition.includes("Clear")) bg.classList.add("bg-clear");
  else if (condition.includes("Cloud")) bg.classList.add("bg-clouds");
  else if (condition.includes("Rain") || condition.includes("Drizzle")) bg.classList.add("bg-rain");
  else if (condition.includes("Snow")) bg.classList.add("bg-snow");
  else if (condition.includes("Thunder")) bg.classList.add("bg-thunder");
  else bg.classList.add("bg-mist");
}
function setWeatherBackground(condition, icon) {
  const bg = document.getElementById("weather-bg");
  if (!bg) return;

  bg.className = "";

  const isNight = icon && icon.includes("n");

  if (isNight) {
    bg.classList.add("bg-night");
    return;
  }

  if (condition.includes("Clear")) bg.classList.add("bg-clear");
  else if (condition.includes("Cloud")) bg.classList.add("bg-clouds");
  else if (condition.includes("Rain") || condition.includes("Drizzle")) bg.classList.add("bg-rain");
  else if (condition.includes("Snow")) bg.classList.add("bg-snow");
  else if (condition.includes("Thunder")) bg.classList.add("bg-thunder");
  else bg.classList.add("bg-mist");
}
