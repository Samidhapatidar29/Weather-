/* ==========================================================================
   WeatherNow – Main JavaScript
   Handles sample weather data, city search validation, and DOM updates.
   Structured so a real weather API can easily replace getWeatherData() later.
   ========================================================================== */

/**
 * Sample weather dataset for the static milestone.
 * Keys are lowercase city names for case-insensitive lookup.
 */
const WEATHER_DATA = {
    vadodara: {
        key: "vadodara",
        city: "Vadodara, India",
        temperature: 32,
        condition: "Sunny",
        icon: "☀️",
        feelsLike: 34,
        windSpeed: "12 km/h",
        humidity: "45%",
        visibility: "10 km",
        pressure: "1012 hPa",
        forecast: [
            { day: "Monday", icon: "☀️", condition: "Sunny", maxTemp: 32, minTemp: 24 },
            { day: "Tuesday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 30, minTemp: 23 },
            { day: "Wednesday", icon: "☁️", condition: "Cloudy", maxTemp: 28, minTemp: 22 },
            { day: "Thursday", icon: "🌧️", condition: "Rainy", maxTemp: 26, minTemp: 21 },
            { day: "Friday", icon: "☀️", condition: "Sunny", maxTemp: 31, minTemp: 24 },
            { day: "Saturday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 29, minTemp: 22 },
            { day: "Sunday", icon: "☁️", condition: "Cloudy", maxTemp: 27, minTemp: 20 }
        ]
    },
    mumbai: {
        key: "mumbai",
        city: "Mumbai, India",
        temperature: 30,
        condition: "Humid & Partly Cloudy",
        icon: "🌤️",
        feelsLike: 35,
        windSpeed: "18 km/h",
        humidity: "74%",
        visibility: "8 km",
        pressure: "1009 hPa",
        forecast: [
            { day: "Monday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 30, minTemp: 25 },
            { day: "Tuesday", icon: "🌧️", condition: "Light Rain", maxTemp: 28, minTemp: 24 },
            { day: "Wednesday", icon: "🌧️", condition: "Showers", maxTemp: 27, minTemp: 24 },
            { day: "Thursday", icon: "☁️", condition: "Cloudy", maxTemp: 29, minTemp: 25 },
            { day: "Friday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 30, minTemp: 25 },
            { day: "Saturday", icon: "☀️", condition: "Sunny", maxTemp: 31, minTemp: 26 },
            { day: "Sunday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 30, minTemp: 25 }
        ]
    },
    delhi: {
        key: "delhi",
        city: "Delhi, India",
        temperature: 26,
        condition: "Clear Sky",
        icon: "☀️",
        feelsLike: 27,
        windSpeed: "9 km/h",
        humidity: "38%",
        visibility: "7 km",
        pressure: "1016 hPa",
        forecast: [
            { day: "Monday", icon: "☀️", condition: "Clear Sky", maxTemp: 26, minTemp: 15 },
            { day: "Tuesday", icon: "☀️", condition: "Sunny", maxTemp: 27, minTemp: 16 },
            { day: "Wednesday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 25, minTemp: 14 },
            { day: "Thursday", icon: "☁️", condition: "Cloudy", maxTemp: 24, minTemp: 14 },
            { day: "Friday", icon: "☀️", condition: "Sunny", maxTemp: 26, minTemp: 15 },
            { day: "Saturday", icon: "☀️", condition: "Clear Sky", maxTemp: 27, minTemp: 16 },
            { day: "Sunday", icon: "🌤️", condition: "Mild Breeze", maxTemp: 26, minTemp: 15 }
        ]
    },
    bengaluru: {
        key: "bengaluru",
        city: "Bengaluru, India",
        temperature: 24,
        condition: "Pleasant Breeze",
        icon: "🌤️",
        feelsLike: 24,
        windSpeed: "14 km/h",
        humidity: "56%",
        visibility: "10 km",
        pressure: "1014 hPa",
        forecast: [
            { day: "Monday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 24, minTemp: 17 },
            { day: "Tuesday", icon: "☁️", condition: "Cloudy", maxTemp: 23, minTemp: 17 },
            { day: "Wednesday", icon: "🌧️", condition: "Evening Rain", maxTemp: 22, minTemp: 16 },
            { day: "Thursday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 24, minTemp: 17 },
            { day: "Friday", icon: "☀️", condition: "Sunny", maxTemp: 25, minTemp: 18 },
            { day: "Saturday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 24, minTemp: 17 },
            { day: "Sunday", icon: "🌧️", condition: "Light Showers", maxTemp: 22, minTemp: 16 }
        ]
    },
    london: {
        key: "london",
        city: "London, UK",
        temperature: 14,
        condition: "Overcast",
        icon: "☁️",
        feelsLike: 12,
        windSpeed: "20 km/h",
        humidity: "78%",
        visibility: "9 km",
        pressure: "1006 hPa",
        forecast: [
            { day: "Monday", icon: "☁️", condition: "Overcast", maxTemp: 14, minTemp: 8 },
            { day: "Tuesday", icon: "🌧️", condition: "Rainy", maxTemp: 12, minTemp: 7 },
            { day: "Wednesday", icon: "🌧️", condition: "Drizzle", maxTemp: 13, minTemp: 8 },
            { day: "Thursday", icon: "🌤️", condition: "Partly Sunny", maxTemp: 15, minTemp: 9 },
            { day: "Friday", icon: "☁️", condition: "Cloudy", maxTemp: 14, minTemp: 8 },
            { day: "Saturday", icon: "🌤️", condition: "Mild & Bright", maxTemp: 16, minTemp: 9 },
            { day: "Sunday", icon: "🌧️", condition: "Light Rain", maxTemp: 13, minTemp: 7 }
        ]
    },
    tokyo: {
        key: "tokyo",
        city: "Tokyo, Japan",
        temperature: 18,
        condition: "Partly Cloudy",
        icon: "🌤️",
        feelsLike: 17,
        windSpeed: "11 km/h",
        humidity: "52%",
        visibility: "12 km",
        pressure: "1018 hPa",
        forecast: [
            { day: "Monday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 18, minTemp: 11 },
            { day: "Tuesday", icon: "☀️", condition: "Sunny", maxTemp: 20, minTemp: 12 },
            { day: "Wednesday", icon: "☀️", condition: "Clear Sky", maxTemp: 21, minTemp: 13 },
            { day: "Thursday", icon: "☁️", condition: "Cloudy", maxTemp: 17, minTemp: 11 },
            { day: "Friday", icon: "🌧️", condition: "Rainy", maxTemp: 15, minTemp: 10 },
            { day: "Saturday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 18, minTemp: 11 },
            { day: "Sunday", icon: "☀️", condition: "Sunny", maxTemp: 19, minTemp: 12 }
        ]
    },
    "new york": {
        key: "new york",
        city: "New York, USA",
        temperature: 11,
        condition: "Breezy & Clear",
        icon: "☀️",
        feelsLike: 9,
        windSpeed: "19 km/h",
        humidity: "48%",
        visibility: "16 km",
        pressure: "1020 hPa",
        forecast: [
            { day: "Monday", icon: "☀️", condition: "Clear & Cool", maxTemp: 11, minTemp: 4 },
            { day: "Tuesday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 12, minTemp: 5 },
            { day: "Wednesday", icon: "☁️", condition: "Cloudy", maxTemp: 10, minTemp: 4 },
            { day: "Thursday", icon: "🌧️", condition: "Showers", maxTemp: 9, minTemp: 3 },
            { day: "Friday", icon: "☀️", condition: "Sunny", maxTemp: 11, minTemp: 4 },
            { day: "Saturday", icon: "☀️", condition: "Bright Sky", maxTemp: 13, minTemp: 6 },
            { day: "Sunday", icon: "🌤️", condition: "Partly Cloudy", maxTemp: 12, minTemp: 5 }
        ]
    }
};

// DOM Element References
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchFeedback = document.getElementById("search-feedback");
const cityChips = document.querySelectorAll(".city-chip");

const cityNameEl = document.getElementById("city-name");
const currentDateEl = document.getElementById("current-date");
const currentIconEl = document.getElementById("current-icon");
const currentTempEl = document.getElementById("current-temp");
const currentConditionEl = document.getElementById("current-condition");
const cardFeelsLikeEl = document.getElementById("card-feels-like");
const cardWindEl = document.getElementById("card-wind");
const cardHumidityEl = document.getElementById("card-humidity");

const detailWindEl = document.getElementById("detail-wind");
const detailHumidityEl = document.getElementById("detail-humidity");
const detailFeelsLikeEl = document.getElementById("detail-feels-like");
const detailVisibilityEl = document.getElementById("detail-visibility");
const detailPressureEl = document.getElementById("detail-pressure");

const forecastListEl = document.getElementById("forecast-list");

/**
 * Formats today's date as "Weekday, Month Day, Year".
 * @returns {string}
 */
function formatCurrentDate() {
    const now = new Date();
    return now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

/**
 * Normalizes a user's city search string.
 * Supports inputs like "Vadodara" or "Vadodara, India".
 * @param {string} rawInput
 * @returns {string}
 */
function normalizeCityQuery(rawInput) {
    const trimmed = rawInput.trim().toLowerCase();
    if (!trimmed) {
        return "";
    }

    return trimmed.split(",")[0].trim();
}

/**
 * Looks up weather data from the local sample dataset.
 * Future enhancement: replace this synchronous lookup with an async fetch() API call.
 * @param {string} cityQuery
 * @returns {object|null}
 */
function getWeatherData(cityQuery) {
    const normalized = normalizeCityQuery(cityQuery);
    if (!normalized) {
        return null;
    }

    return WEATHER_DATA[normalized] || null;
}

/**
 * Displays a validation or status message below the search bar.
 * @param {string} message
 * @param {"error"|"info"|""} type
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
 * Updates the Current Weather Card with the selected city's data.
 * @param {object} data
 */
function renderCurrentWeather(data) {
    cityNameEl.textContent = data.city;
    currentDateEl.textContent = formatCurrentDate();
    currentIconEl.textContent = data.icon;
    currentIconEl.setAttribute("aria-label", data.condition);
    currentTempEl.textContent = `${data.temperature}°C`;
    currentConditionEl.textContent = data.condition;

    cardFeelsLikeEl.textContent = `${data.feelsLike}°C`;
    cardWindEl.textContent = data.windSpeed;
    cardHumidityEl.textContent = data.humidity;
}

/**
 * Updates the 5 Additional Weather Information cards.
 * @param {object} data
 */
function renderWeatherDetails(data) {
    detailWindEl.textContent = data.windSpeed;
    detailHumidityEl.textContent = data.humidity;
    detailFeelsLikeEl.textContent = `${data.feelsLike}°C`;
    detailVisibilityEl.textContent = data.visibility;
    detailPressureEl.textContent = data.pressure;
}

/**
 * Renders the 7 reusable forecast cards for the selected city.
 * @param {Array<object>} forecastDays
 */
function renderForecast(forecastDays) {
    forecastListEl.innerHTML = "";

    forecastDays.forEach((item) => {
        const card = document.createElement("article");
        card.className = "forecast-card";
        card.setAttribute("role", "listitem");

        const dayEl = document.createElement("h3");
        dayEl.className = "forecast-day";
        dayEl.textContent = item.day;

        const iconEl = document.createElement("span");
        iconEl.className = "forecast-icon";
        iconEl.setAttribute("role", "img");
        iconEl.setAttribute("aria-label", item.condition);
        iconEl.textContent = item.icon;

        const conditionEl = document.createElement("p");
        conditionEl.className = "forecast-condition";
        conditionEl.textContent = item.condition;

        const tempsEl = document.createElement("div");
        tempsEl.className = "forecast-temps";

        const maxEl = document.createElement("span");
        maxEl.className = "temp-max";
        maxEl.textContent = `${item.maxTemp}°C`;

        const minEl = document.createElement("span");
        minEl.className = "temp-min";
        minEl.textContent = `${item.minTemp}°C`;

        tempsEl.append(maxEl, minEl);
        card.append(dayEl, iconEl, conditionEl, tempsEl);
        forecastListEl.appendChild(card);
    });
}

/**
 * Highlights the active city chip if it matches the displayed city.
 * @param {string} activeKey
 */
function updateActiveCityChip(activeKey) {
    cityChips.forEach((chip) => {
        const chipCity = chip.dataset.city.toLowerCase();
        chip.classList.toggle("is-active", chipCity === activeKey);
    });
}

/**
 * Validates a city query, fetches sample data, and updates all dashboard sections.
 * @param {string} rawQuery
 */
function loadCityWeather(rawQuery) {
    const trimmed = rawQuery.trim();

    if (!trimmed) {
        showFeedback("Please enter a city name before searching.", "error");
        cityInput.focus();
        return;
    }

    const weatherData = getWeatherData(trimmed);

    if (!weatherData) {
        const availableCities = Object.values(WEATHER_DATA)
            .map((entry) => entry.city.split(",")[0])
            .join(", ");
        showFeedback(
            `Weather data for "${trimmed}" is not available in this static demo. Try: ${availableCities}.`,
            "error"
        );
        return;
    }

    renderCurrentWeather(weatherData);
    renderWeatherDetails(weatherData);
    renderForecast(weatherData.forecast);
    updateActiveCityChip(weatherData.key);
    showFeedback("");
}

// Handle Search Form Submission (Button Click or Enter Key)
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    loadCityWeather(cityInput.value);
});

// Clear error feedback when the user edits the input
cityInput.addEventListener("input", () => {
    if (searchFeedback.classList.contains("is-error")) {
        showFeedback("");
    }
});

// Handle Quick Sample City Chip Clicks
cityChips.forEach((chip) => {
    chip.addEventListener("click", () => {
        const selectedCity = chip.dataset.city;
        cityInput.value = selectedCity;
        loadCityWeather(selectedCity);
    });
});

// Initialize Dashboard with Default City (Vadodara, India)
document.addEventListener("DOMContentLoaded", () => {
    const defaultData = WEATHER_DATA.vadodara;
    renderCurrentWeather(defaultData);
    renderWeatherDetails(defaultData);
    renderForecast(defaultData.forecast);
    updateActiveCityChip(defaultData.key);
    showFeedback("");
});
