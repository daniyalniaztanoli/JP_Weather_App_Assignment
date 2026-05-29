const apiKey = "9aa19f22d94409df4d1ea4102a382f88";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return;
    }

    const data = await response.json();

    document.querySelector(".error").style.display = "none";
    document.querySelector(".weather").style.display = "block";

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity;
    document.querySelector(".wind").innerHTML = data.wind.speed + " Km/h";

    const condition = data.weather[0].main;

    if (condition == "Clouds") {
        weatherIcon.src = "images/clouds.png";
    } 
    else if (condition == "Clear") {
        weatherIcon.src = "images/clear.png";
    } 
    else if (condition == "Rain") {
        weatherIcon.src = "images/rain.png";
    } 
    else if (condition == "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    } 
    else if (condition == "Mist") {
        weatherIcon.src = "images/mist.png";
    }
}

searchBtn.addEventListener("click", () => {
    checkweather(searchBox.value);
});