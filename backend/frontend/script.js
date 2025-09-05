
document.getElementById("getWeatherBtn").addEventListener("click", getWeather);

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const weatherCard = document.getElementById("result");
    const weatherIcon = document.getElementById("weather-icon");
    const cityNameDiv = document.getElementById("city-name");
    const temperatureDiv = document.getElementById("temperature");
    const descriptionDiv = document.getElementById("description");

    if (!city) {
        cityNameDiv.textContent = "Lütfen bir şehir adı girin.";
        temperatureDiv.textContent = "--°C";
        descriptionDiv.textContent = "";
        weatherIcon.className = "fas fa-question fa-3x";
        weatherCard.style.background = "rgba(255,255,255,0.25)";
        return;
    }
    
    try {
        const response = await fetch(`/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (data.error) {
            cityNameDiv.textContent = data.error;
            temperatureDiv.textContent = "--°C";
            descriptionDiv.textContent = "";
            weatherIcon.className = "fas fa-exclamation-triangle fa-3x";
            weatherCard.style.background = "rgba(255,0,0,0.3)";
        } else {
            const temp = data.temp;
            const desc = data.weather.description.toLowerCase();

            cityNameDiv.textContent = data.city_name;
            temperatureDiv.textContent = `${temp}°C`;
            descriptionDiv.textContent = data.weather.description;

            if (desc.includes("sun") || desc.includes("güneş") || desc.includes("clear")) {
                weatherIcon.className = "fas fa-sun fa-3x";
            } else if (desc.includes("cloud") || desc.includes("bulut")) {
                weatherIcon.className = "fas fa-cloud fa-3x";
            } else if (desc.includes("rain") || desc.includes("yağmur")) {
                weatherIcon.className = "fas fa-cloud-showers-heavy fa-3x";
            } else if (desc.includes("snow") || desc.includes("kar")) {
                weatherIcon.className = "fas fa-snowflake fa-3x";
            } else if (desc.includes("storm") || desc.includes("fırtına")) {
                weatherIcon.className = "fas fa-bolt fa-3x";
            } else {
                weatherIcon.className = "fas fa-smog fa-3x";
            }

            if (temp <= 15) {
                weatherCard.style.background = "#87CEFA"; 
            } else if (temp <= 25) {
                weatherCard.style.background = "#90EE90"; 
            } else if (temp <= 30) {
                weatherCard.style.background = "rgba(255, 204, 0, 1)"; 
            } else {
                weatherCard.style.background = "#ce3025ff"; 
            }
        }
    } catch (err) {
        cityNameDiv.textContent = "Veri alınamadı";
        temperatureDiv.textContent = "--°C";
        descriptionDiv.textContent = err.message;
        weatherIcon.className = "fas fa-exclamation-triangle fa-3x";
        weatherCard.style.background = "rgba(255,0,0,0.3)";
    }
}


document.getElementById("weeklyGetWeatherBtn").addEventListener("click", getWeeklyWeather);

async function getWeeklyWeather() {
    const city = document.getElementById("city").value.trim();
    const weeklyDiv = document.getElementById("weekly-result");

    if (!city) {
        weeklyDiv.innerHTML = "<p>Lütfen bir şehir adı girin.</p>";
        return;
    }

    try {
        const response = await fetch(`/forecast/daily?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (data.error) {
            weeklyDiv.innerHTML = `<p>${data.error}</p>`;
            return;
        }

        const container = document.createElement("div");
        container.className = "weekly-container";

        data.data.forEach(day => {
            const card = document.createElement("div");
            card.className = "day-card";

            const icon = document.createElement("i");
            icon.className = getWeatherIcon(day.weather.code);

            const date = document.createElement("div");
            date.className = "date";
            date.textContent = day.valid_date;

            const temp = document.createElement("div");
            temp.className = "temp";
            temp.textContent = `${day.temp}°C`;

            const desc = document.createElement("div");
            desc.className = "desc";
            desc.textContent = day.weather.description;

            card.appendChild(icon);
            card.appendChild(date);
            card.appendChild(temp);
            card.appendChild(desc);

            container.appendChild(card);
        });
        weeklyDiv.innerHTML = ""; 
        weeklyDiv.appendChild(container);

    } catch (err) {
        weeklyDiv.innerHTML = `<p>Hata: ${err.message}</p>`;
    }
}


function getWeatherIcon(code) { // API'den gelen hava koduna göre seçim yapıyor 
    if (code >= 200 && code < 300) return "fas fa-bolt fa-2x"; // fırtına
    if (code >= 300 && code < 600) return "fas fa-cloud-rain fa-2x"; // yağmur
    if (code >= 600 && code < 700) return "fas fa-snowflake fa-2x"; // kar
    if (code === 800) return "fas fa-sun fa-2x"; // güneşli
    if (code > 800) return "fas fa-cloud fa-2x"; // bulutlu
    return "fas fa-smog fa-2x"; // diğer
}
