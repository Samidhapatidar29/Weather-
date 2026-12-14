/* ==========================================================================
   WeatherNow – Week 2: Dynamic Weather Dashboard (Vanilla JavaScript)
   Separates weather data from UI rendering and supports °C / °F conversion
   and sample city search without external APIs or frameworks.
   ========================================================================== */

/* ==========================================================================
   1. Sample Weather Data (Default: Vadodara, India — all temperatures in °C)
   ========================================================================== */
const sampleWeather = {
    current: {
        city: "Vadodara",
        country: "India",
        temperature: 32,
        feelsLike: 34,
        condition: "Sunny",
        humidity: 45,
        windSpeed: 12,
        visibility: 10,
        pressure: 1012
    },
    daily: [
        { date: "Monday", condition: "Sunny", maxTemp: 32, minTemp: 24 },
        { date: "Tuesday", condition: "Partly Cloudy", maxTemp: 30, minTemp: 23 },
        { date: "Wednesday", condition: "Cloudy", maxTemp: 28, minTemp: 22 },
        { date: "Thursday", condition: "Rain", maxTemp: 26, minTemp: 21 },
        { date: "Friday", condition: "Sunny", maxTemp: 31, minTemp: 24 },
        { date: "Saturday", condition: "Partly Cloudy", maxTemp: 29, minTemp: 22 },
        { date: "Sunday", condition: "Cloudy", maxTemp: 27, minTemp: 20 }
    ]
};

/* ==========================================================================
   2. Available City Data (Predefined Sample Datasets in Celsius)
   ========================================================================== */
const cityWeatherData = {
    vadodara: sampleWeather,
    ahmedabad: {
        current: {
            city: "Ahmedabad",
            country: "India",
            temperature: 34,
            feelsLike: 36,
            condition: "Sunny",
            humidity: 38,
            windSpeed: 14,
            visibility: 10,
            pressure: 1010
        },
        daily: [
            { date: "Monday", condition: "Sunny", maxTemp: 34, minTemp: 25 },
            { date: "Tuesday", condition: "Sunny", maxTemp: 35, minTemp: 25 },
            { date: "Wednesday", condition: "Partly Cloudy", maxTemp: 33, minTemp: 24 },
            { date: "Thursday", condition: "Cloudy", maxTemp: 31, minTemp: 23 },
            { date: "Friday", condition: "Rain", maxTemp: 29, minTemp: 22 },
            { date: "Saturday", condition: "Partly Cloudy", maxTemp: 32, minTemp: 24 },
            { date: "Sunday", condition: "Sunny", maxTemp: 34, minTemp: 25 }
        ]
    },
    mumbai: {
        current: {
            city: "Mumbai",
            country: "India",
            temperature: 30,
            feelsLike: 35,
            condition: "Partly Cloudy",
            humidity: 74,
            windSpeed: 18,
            visibility: 8,
            pressure: 1009
        },
        daily: [
            { date: "Monday", condition: "Partly Cloudy", maxTemp: 30, minTemp: 25 },
            { date: "Tuesday", condition: "Rain", maxTemp: 28, minTemp: 24 },
            { date: "Wednesday", condition: "Thunderstorm", maxTemp: 27, minTemp: 24 },
            { date: "Thursday", condition: "Cloudy", maxTemp: 29, minTemp: 25 },
            { date: "Friday", condition: "Partly Cloudy", maxTemp: 30, minTemp: 25 },
            { date: "Saturday", condition: "Sunny", maxTemp: 31, minTemp: 26 },
            { date: "Sunday", condition: "Partly Cloudy", maxTemp: 30, minTemp: 25 }
        ]
    },
    delhi: {
        current: {
            city: "Delhi",
            country: "India",
            temperature: 26,
            feelsLike: 27,
            condition: "Sunny",
            humidity: 38,
            windSpeed: 9,
            visibility: 7,
            pressure: 1016
        },
        daily: [
            { date: "Monday", condition: "Sunny", maxTemp: 26, minTemp: 15 },
            { date: "Tuesday", condition: "Sunny", maxTemp: 27, minTemp: 16 },
            { date: "Wednesday", condition: "Partly Cloudy", maxTemp: 25, minTemp: 14 },
            { date: "Thursday", condition: "Cloudy", maxTemp: 24, minTemp: 14 },
            { date: "Friday", condition: "Sunny", maxTemp: 26, minTemp: 15 },
            { date: "Saturday", condition: "Sunny", maxTemp: 27, minTemp: 16 },
            { date: "Sunday", condition: "Partly Cloudy", maxTemp: 26, minTemp: 15 }
        ]
    },
    bengaluru: {
        current: {
            city: "Bengaluru",
            country: "India",
            temperature: 24,
            feelsLike: 24,
            condition: "Partly Cloudy",
            humidity: 56,
            windSpeed: 14,
            visibility: 10,
            pressure: 1014
        },
        daily: [
            { date: "Monday", condition: "Partly Cloudy", maxTemp: 24, minTemp: 17 },
            { date: "Tuesday", condition: "Cloudy", maxTemp: 23, minTemp: 17 },
            { date: "Wednesday", condition: "Rain", maxTemp: 22, minTemp: 16 },
            { date: "Thursday", condition: "Thunderstorm", maxTemp: 23, minTemp: 16 },
            { date: "Friday", condition: "Sunny", maxTemp: 25, minTemp: 18 },
            { date: "Saturday", condition: "Partly Cloudy", maxTemp: 24, minTemp: 17 },
            { date: "Sunday", condition: "Rain", maxTemp: 22, minTemp: 16 }
        ]
    },
    london: {
        current: {
            city: "London",
            country: "UK",
            temperature: 14,
            feelsLike: 12,
            condition: "Cloudy",
            humidity: 78,
            windSpeed: 20,
            visibility: 9,
            pressure: 1006
        },
        daily: [
            { date: "Monday", condition: "Cloudy", maxTemp: 14, minTemp: 8 },
            { date: "Tuesday", condition: "Rain", maxTemp: 12, minTemp: 7 },
            { date: "Wednesday", condition: "Rain", maxTemp: 13, minTemp: 8 },
            { date: "Thursday", condition: "Partly Cloudy", maxTemp: 15, minTemp: 9 },
            { date: "Friday", condition: "Cloudy", maxTemp: 14, minTemp: 8 },
            { date: "Saturday", condition: "Partly Cloudy", maxTemp: 16, minTemp: 9 },
            { date: "Sunday", condition: "Rain", maxTemp: 13, minTemp: 7 }
        ]
    },
    tokyo: {
        current: {
            city: "Tokyo",
            country: "Japan",
            temperature: 18,
            feelsLike: 17,
            condition: "Partly Cloudy",
            humidity: 52,
            windSpeed: 11,
            visibility: 12,
            pressure: 1018
        },
        daily: [
            { date: "Monday", condition: "Partly Cloudy", maxTemp: 18, minTemp: 11 },
            { date: "Tuesday", condition: "Sunny", maxTemp: 20, minTemp: 12 },
            { date: "Wednesday", condition: "Sunny", maxTemp: 21, minTemp: 13 },
            { date: "Thursday", condition: "Cloudy", maxTemp: 17, minTemp: 11 },
            { date: "Friday", condition: "Rain", maxTemp: 15, minTemp: 10 },
            { date: "Saturday", condition: "Partly Cloudy", maxTemp: 18, minTemp: 11 },
            { date: "Sunday", condition: "Sunny", maxTemp: 19, minTemp: 12 }
        ]
    },
    "new york": {
        current: {
            city: "New York",
            country: "USA",
            temperature: 11,
            feelsLike: 9,
            condition: "Sunny",
            humidity: 48,
            windSpeed: 19,
            visibility: 16,
            pressure: 1020
        },
        daily: [
            { date: "Monday", condition: "Sunny", maxTemp: 11, minTemp: 4 },
            { date: "Tuesday", condition: "Partly Cloudy", maxTemp: 12, minTemp: 5 },
            { date: "Wednesday", condition: "Cloudy", maxTemp: 10, minTemp: 4 },
            { date: "Thursday", condition: "Rain", maxTemp: 9, minTemp: 3 },
            { date: "Friday", condition: "Snow", maxTemp: 2, minTemp: -3 },
            { date: "Saturday", condition: "Sunny", maxTemp: 8, minTemp: 2 },
            { date: "Sunday", condition: "Partly Cloudy", maxTemp: 10, minTemp: 4 }
        ]
    }
};

/* ==========================================================================
   3. Global Unit Variable & Active State
   ========================================================================== */
let unit = "C";
let activeWeather = sampleWeather;

// DOM Element References
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchFeedback = document.getElementById("search-feedback");
const cityChips = document.querySelectorAll(".city-chip");
const unitButtons = document.querySelectorAll(".unit-btn");

const currentWeatherCardEl = document.getElementById("current-weather-card");
const detailWindEl = document.getElementById("detail-wind");
const detailHumidityEl = document.getElementById("detail-humidity");
const detailFeelsLikeEl = document.getElementById("detail-feels-like");
const detailVisibilityEl = document.getElementById("detail-visibility");
const detailPressureEl = document.getElementById("detail-pressure");
const forecastListEl = document.getElementById("forecast-list");

/* ==========================================================================
   4. getWeatherEmoji()
   ========================================================================== */
/**
 * Maps a weather condition string to its matching emoji icon.
 * @param {string} condition - Weather condition name (e.g., "Sunny", "Rain").
 * @returns {string} Weather emoji.
 */
function getWeatherEmoji(condition) {
    const emojiMap = {
        sunny: "☀️",
        cloudy: "☁️",
        "partly cloudy": "🌤️",
        rain: "🌧️",
        snow: "❄️",
        thunderstorm: "⛈️"
    };

    const normalized = String(condition || "").trim().toLowerCase();
    return emojiMap[normalized] || "🌤️";
}

/* ==========================================================================
   5. toFahrenheit()
   ========================================================================== */
/**
 * Converts a Celsius temperature to rounded Fahrenheit.
 * @param {number} c - Temperature in Celsius.
 * @returns {number} Rounded temperature in Fahrenheit.
 */
function toFahrenheit(c) {
    return Math.round((c * 9 / 5) + 32);
}

/* ==========================================================================
   6. Temperature Formatting Helper
   ========================================================================== */
/**
 * Formats a Celsius value using the currently active unit ("C" or "F")
 * without modifying the original stored Celsius data.
 * @param {number} tempInCelsius - Original temperature in °C.
 * @returns {string} Formatted temperature string (e.g., "32°C" or "90°F").
 */
function formatTemperature(tempInCelsius) {
    if (unit === "F") {
        return `${toFahrenheit(tempInCelsius)}°F`;
    }
    return `${tempInCelsius}°C`;
}

/**
 * Formats today's date in a readable format for the current weather header.
 * @returns {string} Formatted date string.
 */
function formatCurrentDate() {
    return new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

/* ==========================================================================
   7. renderCurrent()
   ========================================================================== */
/**
 * Dynamically renders the Current Weather Card and Weather Details cards
 * from the provided weather data object using template literals.
 * @param {object} data - Current weather object (or full weather object).
 */
function renderCurrent(data) {
    const current = data.current ? data.current : data;
    const emoji = getWeatherEmoji(current.condition);
    const formattedTemp = formatTemperature(current.temperature);
    const formattedFeelsLike = formatTemperature(current.feelsLike);

    currentWeatherCardEl.innerHTML = `
        <div class="current-header">
            <h2 id="city-name" class="city-name">${current.city}, ${current.country}</h2>
            <p id="current-date" class="current-date">${formatCurrentDate()}</p>
        </div>

        <div class="current-hero">
            <div class="temp-block">
                <p id="current-temp" class="current-temp">${formattedTemp}</p>
                <p id="current-condition" class="current-condition">${current.condition}</p>
            </div>
            <span id="current-icon" class="current-weather-icon" role="img" aria-label="${current.condition}">${emoji}</span>
        </div>

        <dl class="current-metrics" aria-label="Key weather readings">
            <div class="metric-item">
                <dt class="metric-label">Feels Like</dt>
                <dd id="card-feels-like" class="metric-value">${formattedFeelsLike}</dd>
            </div>
            <div class="metric-item">
                <dt class="metric-label">Wind</dt>
                <dd id="card-wind" class="metric-value">${current.windSpeed} km/h</dd>
            </div>
            <div class="metric-item">
                <dt class="metric-label">Humidity</dt>
                <dd id="card-humidity" class="metric-value">${current.humidity}%</dd>
            </div>
        </dl>
    `;

    // Keep the Weather Details panel synchronized with the active city and unit
    detailWindEl.textContent = `${current.windSpeed} km/h`;
    detailHumidityEl.textContent = `${current.humidity}%`;
    detailFeelsLikeEl.textContent = formattedFeelsLike;
    detailVisibilityEl.textContent = `${current.visibility ?? 10} km`;
    detailPressureEl.textContent = `${current.pressure ?? 1012} hPa`;
}

/* ==========================================================================
   8. renderForecast()
   ========================================================================== */
/**
 * Dynamically generates and inserts the 7 forecast cards into #forecast-list
 * using template literals and the shared .forecast-card class.
 * @param {Array<object>} days - Array of seven daily forecast objects.
 */
function renderForecast(days) {
    const forecastHTML = days
        .map((day) => {
            const emoji = getWeatherEmoji(day.condition);
            const maxFormatted = formatTemperature(day.maxTemp);
            const minFormatted = formatTemperature(day.minTemp);

            return `
                <article class="forecast-card" role="listitem">
                    <h3 class="forecast-day">${day.date}</h3>
                    <span class="forecast-icon" role="img" aria-label="${day.condition}">${emoji}</span>
                    <p class="forecast-condition">${day.condition}</p>
                    <div class="forecast-temps">
                        <span class="temp-max">${maxFormatted}</span>
                        <span class="temp-min">${minFormatted}</span>
                    </div>
                </article>
            `;
        })
        .join("");

    forecastListEl.innerHTML = forecastHTML;
}

/* ==========================================================================
   9. renderDashboard()
   ========================================================================== */
/**
 * Updates UI indicators (unit buttons & city chips) and re-renders both the
 * current weather card and the 7-day forecast for the active city.
 */
function renderDashboard() {
    renderCurrent(activeWeather.current);
    renderForecast(activeWeather.daily);

    // Sync active state on the °C / °F toggle buttons
    unitButtons.forEach((button) => {
        const isSelected = button.dataset.unit === unit;
        button.classList.toggle("is-active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });

    // Sync active highlight on the quick city chips
    const activeCityName = activeWeather.current.city.toLowerCase();
    cityChips.forEach((chip) => {
        const isMatch = chip.dataset.city.toLowerCase() === activeCityName;
        chip.classList.toggle("is-active", isMatch);
    });
}

/**
 * Displays or clears a validation/status message below the search form.
 * @param {string} message - Message to show (empty string clears feedback).
 * @param {"error"|"info"|""} type - Visual style variant.
 */
function showFeedback(message, type = "") {
    searchFeedback.textContent = message;
    searchFeedback.classList.remove("is-error", "is-info");

    if (type === "error") {
        searchFeedback.classList.add("is-error");
    } else if (type === "info") {
        searchFeedback.classList.add("is-info");
    }
}

/**
 * Looks up a city in the predefined sample dataset (supports "City" or "City, Country").
 * @param {string} rawQuery - User-entered city text.
 * @returns {object|null} Matching city weather object or null if unavailable.
 */
function findCityWeather(rawQuery) {
    const normalized = rawQuery.trim().toLowerCase().split(",")[0].trim();
    return cityWeatherData[normalized] || null;
}

/**
 * Validates a search query and switches the dashboard to the matching city.
 * @param {string} rawQuery - City name from search input or quick chip.
 */
function handleCitySearch(rawQuery) {
    const trimmed = rawQuery.trim();

    if (!trimmed) {
        showFeedback("Please enter a city name before searching.", "error");
        cityInput.focus();
        return;
    }

    const matchedWeather = findCityWeather(trimmed);

    if (!matchedWeather) {
        const supportedCities = Object.values(cityWeatherData)
            .map((entry) => entry.current.city)
            .join(", ");
        showFeedback(
            `Weather data for "${trimmed}" is not available in this sample demo. Try: ${supportedCities}.`,
            "error"
        );
        return;
    }

    activeWeather = matchedWeather;
    showFeedback("");
    renderDashboard();
}

/* ==========================================================================
   10. Search Form Event Listener
   ========================================================================== */
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handleCitySearch(cityInput.value);
});

// Clear error feedback when the user starts typing a new city
cityInput.addEventListener("input", () => {
    if (searchFeedback.classList.contains("is-error")) {
        showFeedback("");
    }
});

// Allow clicking quick sample city pills to switch cities immediately
cityChips.forEach((chip) => {
    chip.addEventListener("click", () => {
        const selectedCity = chip.dataset.city;
        cityInput.value = selectedCity;
        handleCitySearch(selectedCity);
    });
});

/* ==========================================================================
   11. Celsius / Fahrenheit Toggle Event Listener
   ========================================================================== */
unitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedUnit = button.dataset.unit;
        if (selectedUnit && selectedUnit !== unit) {
            unit = selectedUnit;
            renderDashboard();
        }
    });
});

/* ==========================================================================
   12. Initial Dashboard Rendering
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    renderDashboard();
});
