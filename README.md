# WeatherNow – Weather Dashboard

**WeatherNow** is a clean, modern, and responsive weather dashboard built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript**. It displays current weather conditions, atmospheric highlights, and a 7-day forecast using a structured local sample dataset, designed to be beginner-friendly and easy to extend with a live weather API in future milestones.

---

## Features

- **Header & Navigation**: Branded header with the WeatherNow logo, *"Your Daily Weather Companion"* tagline, and quick section links.
- **City Search & Validation**:
  - Search bar with icon, accessible label, and submit button (supports clicking **Search** or pressing **Enter**).
  - Input validation for empty queries and friendly feedback for cities outside the sample dataset.
  - One-click quick sample city pills (`Vadodara`, `Mumbai`, `Delhi`, `Bengaluru`, `London`, `Tokyo`, `New York`).
- **Current Weather Card**: Displays city name, current date & day, prominent temperature, weather icon, sky condition, feels-like temperature, wind speed, and humidity (defaults to **Vadodara, India**).
- **Weather Details**: Reusable highlight cards for **Wind Speed**, **Humidity**, **Feels Like**, **Visibility**, and **Air Pressure**.
- **7-Day Weather Forecast**: Seven consistently styled forecast cards showing day name, weather icon, weather condition, maximum temperature, and minimum temperature.
- **Responsive Design**:
  - Desktop: Multi-column grid and 7-card forecast row.
  - Tablet & Mobile: Stacked current weather metrics and horizontally scrollable 7-day forecast cards with zero horizontal page overflow.

---

## Tech Stack

- **HTML5** – Semantic structure and accessible landmarks
- **CSS3** – Custom properties, Flexbox, CSS Grid, responsive media queries, and subtle animations (no inline CSS)
- **JavaScript (ES6)** – Sample weather data, input validation, and dynamic DOM rendering
- **Google Fonts** – `Poppins` and `Inter` typography

> No external CSS/JS frameworks (such as React, Bootstrap, or Tailwind) are used.

---

## Project Structure

```text
WeatherNow/
├── index.html   # Semantic dashboard markup
├── style.css    # Theme variables, responsive layouts, and card styles
├── script.js    # Sample weather dataset, search handling, and UI updates
└── README.md    # Project documentation and setup instructions
```

---

## Getting Started

1. **Clone or download** this repository:
   ```bash
   git clone <your-repository-url>
   cd Weather-
   ```
2. **Run locally** using either method:
   - **Option A:** Open `index.html` directly in any modern web browser.
   - **Option B:** Serve the folder with a lightweight local server (e.g. VS Code **Live Server** or `python -m http.server 8000`) and visit `http://localhost:8000`.

---

## Sample Cities Supported

You can search for or click any of the following cities in this static milestone:

- **Vadodara** (Default)
- **Mumbai**
- **Delhi**
- **Bengaluru**
- **London**
- **Tokyo**
- **New York**

---

## Future Enhancements

The JavaScript data lookup (`getWeatherData` in `script.js`) is separated from the DOM rendering functions so the project is ready for future upgrades:

- Real-time weather API integration (e.g., OpenWeatherMap or WeatherAPI)
- Automatic current location detection using the browser Geolocation API
- Search autocomplete suggestions
- Celsius / Fahrenheit unit toggle
- Hourly weather forecast
- Dynamic weather backgrounds and Dark Mode
