const apiKey = "4e8a0eab856a4a0ea27135308262706";


async function getWeather(city) {

    try {

        const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            alert("City not found!");
            return;
        }

        updateUI(data);
        updateTodayForecast(data);
        updateWeeklyForecast(data);

    } catch (error) {
        console.error(error);
    }
}


// ==============================
// Current Weather
// ==============================
function updateUI(data) {

    document.getElementById("cityName").textContent =
        data.location.name;

    document.getElementById("humidity-text").textContent =
        "Humidity: " + data.current.humidity + "%";

    document.getElementById("currentTemp").textContent =
        Math.round(data.current.temp_c) + "°C";

    document.getElementById("weatherIcon").src =
        "https:" + data.current.condition.icon;

    document.getElementById("weatherIcon").alt =
        data.current.condition.text;

    document.getElementById("humidity").textContent =
        data.current.humidity + "%";

    document.getElementById("windSpeed").textContent =
        data.current.wind_kph + " km/h";

    document.getElementById("uvIndex").textContent =
        data.current.uv;

    document.getElementById("realFeel").textContent =
        Math.round(data.current.feelslike_c) + "°C";

}

// ==============================
// Today's Forecast
// ==============================
function updateTodayForecast(data) {

    const container = document.getElementById("forecast-container");

    container.innerHTML = "";

    const hours = data.forecast.forecastday[0].hour;

    const targetHours = [6, 9, 12, 15, 18, 21];

    const selectedHours = hours.filter(hour => {

        const hourNumber =
            parseInt(hour.time.split(" ")[1].split(":")[0]);

        return targetHours.includes(hourNumber);

    });

    const currentHour = new Date().getHours();

    let highlightHour = targetHours[0];

    for (const hour of targetHours) {

        if (currentHour >= hour) {
            highlightHour = hour;
        }

    }

    selectedHours.forEach(hour => {

        const hourNumber =
            parseInt(hour.time.split(" ")[1].split(":")[0]);

        const card = document.createElement("div");

        card.classList.add("forecast-card");

        

        card.innerHTML = `
            <p class="forecast-time">${formatTime(hour.time.split(" ")[1])}</p>

            <img
                src="https:${hour.condition.icon}"
                alt="${hour.condition.text}"
            >

            <p class="forecast-temp">${Math.round(hour.temp_c)}°C</p>
        `;

        container.appendChild(card);

    });

}

// ==============================
// Weekly Forecast
// ==============================
function updateWeeklyForecast(data) {

    const container =
        document.getElementById("weekly-forecast-container");

    container.innerHTML = "";

    const today =
        new Date().toLocaleDateString("en-US", {
            weekday: "long"
        });

    data.forecast.forecastday.forEach(day => {

        const dayName =
            new Date(day.date).toLocaleDateString("en-US", {
                weekday: "long"
            });
            
        const condition =
            simplifyCondition(day.day.condition.text);

        const card =
            document.createElement("div");

        card.classList.add("weekly-forecast-card");

        if (dayName === today) {
            card.classList.add("today");
        }

        card.innerHTML = `
            <p class="forecast-day">
                ${dayName}
            </p>

            <div class="forecast-weather">

                <img
                    src="https:${day.day.condition.icon}"
                    alt="${condition}"
                >

                <p class="forecast-condition">
                    ${condition}
                </p>

            </div>

            <p class="forecast-temp">
                ${Math.round(day.day.maxtemp_c)}°
                /
                ${Math.round(day.day.mintemp_c)}°
            </p>
        `;

        container.appendChild(card);

    });

}

// ==============================
// Simplify Condition
// ==============================
function simplifyCondition(text) {

    text = text.toLowerCase();

    if (text.includes("thunder") || text.includes("storm"))
        return "Stormy";

    if (text.includes("rain") || text.includes("drizzle") || text.includes("shower"))
        return "Rainy";

    if (text.includes("snow"))
        return "Snowy";

    if (text.includes("overcast") || text.includes("cloud"))
        return "Cloudy";

    if (text.includes("sun") || text.includes("clear"))
        return "Sunny";

    return "Partly Cloudy";
}

// ==============================
// Format Time
// ==============================
function formatTime(time) {

    let hour = parseInt(time.split(":")[0]);

    let ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12;

    if (hour === 0) {
        hour = 12;
    }

    return `${hour}:00 ${ampm}`;

}

// ==============================
// Search
// ==============================
const searchInput =
    document.getElementById("searchInput");

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        const city = searchInput.value.trim();

        if (city !== "") {
            getWeather(city);
        }

    }

});

// ==============================
// Default City
// ==============================
window.addEventListener("load", () => {

    getWeather("Colombo");

});




