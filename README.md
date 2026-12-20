# 🌤️ Atmosphere — Modern Weather Experience

A modern, responsive and interactive weather application built to make weather forecasting more intuitive, informative and visually engaging.

Atmosphere brings real-time weather information, location-based forecasts and a clean multi-page experience together in one place.

🔗 **Live Demo:** [Atmosphere Weather App](https://weatherapp-dailyuse.netlify.app/)

---

## 📌 About The Project

**Atmosphere** is a modern weather application designed to provide a detailed understanding of current weather conditions and upcoming forecasts.

Built with React and powered by weather data APIs, the application focuses on delivering a smooth user experience through organized weather information, intuitive navigation and responsive layouts.

Rather than presenting everything on one long page, Atmosphere aims to create a structured weather experience where different weather insights can be explored easily.

### Project Highlights

- Modern weather-focused interface
- Location-based weather information
- City search with location suggestions
- Current weather conditions
- Hourly and daily forecasts
- Interactive weather visualization
- Responsive layouts
- Organized and scalable React architecture

---

## ✨ Features

### 🔍 Smart Location Search
- Search for cities and locations.
- Search suggestions for easier navigation.
- Debounced search to avoid unnecessary requests.
- Location-based weather results.

### 📍 Current Location Detection
- Access weather information using device geolocation.
- Automatically retrieve weather for the detected coordinates.
- Support for manually searching other locations.

### 🌡️ Current Weather
View essential weather information, including:
- Current temperature
- Feels-like temperature
- Weather conditions
- Humidity
- Wind speed
- Cloud coverage
- Precipitation
- UV information

### 🕐 Hourly Forecast
- Explore upcoming hourly weather conditions.
- Track temperature changes throughout the day.
- Understand changing weather conditions.

### 📅 Weather Forecast
- Explore upcoming forecast information.
- Understand temperature trends.
- Plan daily activities using forecast data.

### 🗺️ Weather Visualization
- Weather-related visual information.
- Map-oriented weather exploration.

### 🎨 Personalization
- Light and dark theme support.
- Celsius and Fahrenheit temperature preferences.

### 📱 Responsive Experience
Designed to provide a consistent experience across:
- Desktop
- Laptop
- Tablet
- Mobile devices

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based UI development |
| JavaScript | Application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| Vite | Development server and build tooling |
| React Router | Multi-page navigation |
| TanStack Query | Server-state and data-fetching management |
| Open-Meteo API | Weather forecast data |
| Open-Meteo Geocoding API | Location search and coordinates |
| Netlify | Deployment |

---

## 🏗️ Application Architecture

Atmosphere follows a modular frontend architecture that separates reusable components, pages, API services and application logic.

```text
Atmosphere/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Layout/
│   │   ├── Navigation/
│   │   ├── Location/
│   │   ├── Weather/
│   │   └── Shared/
│   │
│   ├── pages/
│   │
│   ├── services/
│   │   ├── weatherApi.js
│   │   └── geocodingApi.js
│   │
│   ├── hooks/
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

*Note: This is a conceptual architecture overview; refer to the repository for the exact current folder structure.*

---

## ⚙️ Weather Data & API Integration

Atmosphere uses Open-Meteo services for weather information and location discovery.

**Weather Forecast API**
- Retrieves current weather conditions.
- Provides hourly weather forecasts.
- Provides daily forecast information.

**Geocoding API**
- Converts searched location names into geographical coordinates.
- Helps identify locations for weather requests.

**Data Handling**
- React Query for managing asynchronous server state.
- Query caching to reduce unnecessary API requests.
- Debounced location search for improved efficiency.

---

## 🚀 Getting Started

Follow these instructions to run Atmosphere locally.

### 1. Clone the Repository

```bash
git clone https://github.com/sristigupta04/Atmosphere.git
```

### 2. Navigate to the Project

```bash
cd Atmosphere
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore the application.

### 5. Create Production Build

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

---

## ⚡ Performance & Development Practices

- Modular and reusable React components.
- Organized separation of application responsibilities.
- Efficient API data management.
- Query caching for improved data retrieval.
- Debounced search functionality.
- Responsive frontend implementation.
- Vite-powered development and production builds.

---

## 🎯 Project Objectives

Atmosphere was developed to explore and implement practical modern frontend development concepts, including:

- Building scalable React applications.
- Working with third-party APIs.
- Managing asynchronous application data.
- Implementing location-based functionality.
- Creating multi-page user experiences.
- Developing responsive interfaces.
- Improving application performance.
- Structuring maintainable frontend code.

---

## 🔮 Future Enhancements

Potential improvements for future versions:

- ⭐ Favorite and saved locations.
- 🔔 Weather alerts and notifications.
- 📊 Advanced weather charts.
- 🌧️ Detailed precipitation visualization.
- 🌅 Sunrise and sunset information.
- 🕒 Recent search history.
- 🌍 Improved international location support.
- 📱 Progressive Web App capabilities.
- ⚡ Further performance optimization.

---

## 🌐 Live Application

Experience Atmosphere:

**[Launch Atmosphere](https://weatherapp-dailyuse.netlify.app/)**

**GitHub Repository:**  
[github.com/sristigupta04/Atmosphere](https://github.com/sristigupta04/Atmosphere)

---

## 👩‍💻 Author

**Sristi Gupta**

Frontend Developer | React.js | MERN Stack Development

GitHub: [@sristigupta04](https://github.com/sristigupta04)

---

## 📄 License

This project is developed for learning, experimentation and portfolio purposes.
