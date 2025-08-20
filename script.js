const apiKey = '29808dba63004e3596b82131251908';

function searchCity() {
    const city = document.getElementById('city-input').value;
    if (!city) return alert("Please enter a city");

    fetchWeather(city); // Calls the fetchWeather function below
}

// Fetches weather data from the API
function fetchWeather(city) {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`;

    document.getElementById('loading').style.display = 'block'; // Show loading

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayWeather(data))
        .catch(() => alert("City not found or API error"))
        .finally(() => {
            document.getElementById('loading').style.display = 'none'; // Hide loading
        });
}

function fetchWeather(city) {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`;

    fetch(url)
        .then((res) => res.json())
        .then((data) => displayWeather(data))
        .catch(() => alert("City not found or API error"));
}

function displayWeather(data) {
    document.body.className = "result-page";

    const forecastDays = data.forecast.forecastday;

    const forecastHTML = forecastDays.map((item) => {
        const date = new Date(item.date).toLocaleDateString();
        return `
            <div class="forecast-box">
                <h3>${date}</h3>
                <img src="https:${item.day.condition.icon}" />
                <p>${item.day.condition.text}</p>
                <p>${item.day.avgtemp_c}°C</p>
            </div>
        `;
    }).join('');

    document.getElementById('weather-info').innerHTML = `
        <div class="result-header">
            <h1>7-Day Forecast: ${data.location.name}, ${data.location.country}</h1>
        </div>
        <div class="forecast-container">
            ${forecastHTML}
        </div>
        <button class="back-btn" onclick="location.reload()">← Back</button>
    `;
}
