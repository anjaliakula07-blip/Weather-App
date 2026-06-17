const apiKey = "50606c76f8d079bac9f45066b47178d0";

const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const cityInput = document.getElementById("cityInput");

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

searchBtn.addEventListener("click", () => {
    const cityName = cityInput.value.trim();

    if (cityName === "") {
        alert("Please enter a city name");
        return;
    }

    getWeatherByCity(cityName);
});

locationBtn.addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(getWeatherByLocation, showError);
    } else {
        alert("Geolocation is not supported by this browser");
    }
});

async function getWeatherByCity(cityName) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

async function getWeatherByLocation(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

async function fetchWeather(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert(data.message);
            return;
        }

        city.innerText = data.name;
        temp.innerText = data.main.temp + " °C";
        description.innerText = data.weather[0].description;
        humidity.innerText = "Humidity: " + data.main.humidity + "%";
        wind.innerText = "Wind Speed: " + data.wind.speed + " m/s";

        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    } catch (error) {
        alert("Something went wrong");
    }
}

function showError() {
    alert("Please allow location access to get your current weather");
}