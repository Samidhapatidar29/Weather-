# WeatherNow – Dynamic Weather Dashboard

**WeatherNow** is a modern, responsive weather dashboard built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**. Originally designed with static HTML and CSS in Week 1, the Week 2 upgrade dynamically renders current weather conditions, atmospheric highlights, and a 7-day weather forecast from structured JavaScript objects and arrays—complete with **Celsius / Fahrenheit (`°C` / `°F`)** temperature conversion and sample city search.

---

## Features

- **Dynamic Current Weather Rendering (`renderCurrent`)**: Displays city, country, current date, temperature, feels-like temperature, sky condition, weather emoji, wind speed, and humidity from the `sampleWeather` JavaScript object (defaults to **Vadodara, India**).
- **Dynamic 7-Day Forecast (`renderForecast`)**: Generates all seven forecast cards dynamically using JavaScript template literals and inserts them into `#forecast-list` with no hard-coded forecast HTML.
- **Weather Condition Emojis (`getWeatherEmoji`)**: Maps conditions (`Sunny` ☀️, `Partly Cloudy` 🌤️, `Cloudy` ☁️, `Rain` 🌧️, `Snow` ❄️, `Thunderstorm` ⛈️) to matching emojis.
- **Celsius / Fahrenheit Toggle (`toFahrenheit`)**:
  - Switch seamlessly between `°C` and `°F` using the header toggle.
  - Converts current temperature, feels-like temperature, and all 7-day max/min forecast temperatures using `Math.round((c * 9 / 5) + 32)`.
  - Preserves the original Celsius dataset without mutating it.
- **City Search & Validation**:
  - Prevents default form submission and validates empty searches with a clear error message.
  - Switches dashboard data dynamically when searching supported sample cities (e.g., **Vadodara**, **Ahmedabad**, **Mumbai**, **Delhi**, **Bengaluru**, **London**, **Tokyo**, **New York**).
  - Displays a friendly message for unavailable cities.
- **Responsive Design**:
  - Desktop & laptop multi-column grid and 7-card forecast row.
  - Tablet & mobile stacked layout with horizontally scrollable 7-day forecast cards and zero unwanted horizontal overflow.

---

## Technologies Used

- **HTML5** – Semantic structure and accessible landmarks
- **CSS3** – Custom properties, Flexbox, CSS Grid, responsive media queries, and hover transitions
- **Vanilla JavaScript (ES6+)** – Objects, arrays, template literals, DOM manipulation, and event listeners
- **Google Fonts** – `Inter` typography
- **Git & GitHub** – Version control and repository hosting

> Built strictly with Vanilla JavaScript—no React, Vue, Angular, Bootstrap, or Tailwind CSS.

---

## Project Folder Structure

```text
WeatherNow/
├── index.html   # Semantic dashboard structure with dynamic containers & unit toggle
├── style.css    # Theme variables, responsive grid/flex layouts, and component styles
├── script.js    # Sample weather data, emoji/unit helpers, and dynamic DOM rendering
└── README.md    # Project documentation and setup guide
```

---

## How to Run the Application

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Samidhapatidar29/Weather-.git
   cd Weather-
   ```
2. **Open in browser:**
   - **Option A:** Open `index.html` directly in any modern web browser.
   - **Option B:** Run a local static server (such as VS Code **Live Server** or Python):
     ```bash
     python -m http.server 8000
     ```
     Then open `http://localhost:8000` in your browser.

---

## Screenshots

- **Desktop Dashboard (Vadodara – °C):** Displays the branded header with `°C / °F` toggle, search bar, current weather card (`32°C`), weather details grid, and 7 dynamically generated forecast cards.
- **Fahrenheit Conversion (°F):** Clicking `°F` updates current temperature (`32°C` → `90°F`), feels-like (`34°C` → `93°F`), and all 7 forecast cards.
- **City Search (Ahmedabad):** Searching `Ahmedabad` switches the dashboard to Ahmedabad's predefined weather dataset (`34°C`).
- **Mobile View:** Responsive stacked current weather metrics and horizontally scrollable 7-day forecast strip.
