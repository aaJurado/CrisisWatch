
// ==========================================
// CRISISWATCH - DASHBOARD JAVASCRIPT
// ==========================================

const apiRequest = window.CrisisWatch.fetchJSON;

let allEvents = [];
let filteredEvents = [];
let savedLocations = [];

let map;
let eventLayer;
let savedLayer;
let disasterChart;

let visibleEvents = 25;

// ==========================================
// CITY COORDINATES
// ==========================================

const cities = {
    "Washington DC": [38.9072, -77.0369],
    "Baltimore": [39.2904, -76.6122],
    "New York": [40.7128, -74.0060],
    "Los Angeles": [34.0522, -118.2437],
    "Miami": [25.7617, -80.1918],
    "Houston": [29.7604, -95.3698],
    "Seattle": [47.6062, -122.3321],
    "San Francisco": [37.7749, -122.4194],
    "Chicago": [41.8781, -87.6298]
};

const colors = {
    earthquake: "#dc2626",
    weather: "#2563eb",
    nature: "#ea580c"
};

function element(id) {
    return document.getElementById(id);
}

// ==========================================
// INITIALIZE DASHBOARD
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    initializeMap();
    initializeChart();

    element("refresh-btn").addEventListener("click", loadDisasterData);

    element("search-input").addEventListener("input", applyFilters);

    element("category-filter").addEventListener("change", applyFilters);

    element("reset-btn").addEventListener("click", resetFilters);

    element("save-location-form").addEventListener("submit", saveLocation);

    element("load-more-btn").addEventListener("click", function () {
        visibleEvents += 25;
        renderEventList();
    });

    loadDisasterData();
    loadSavedLocations();

});

// ==========================================
// LEAFLET INTERACTIVE MAP
// ==========================================

function initializeMap() {

    if (typeof L === "undefined") {
        element("map").textContent = "Map library unavailable.";
        return;
    }

    map = L.map("map").setView([25, -25], 2);

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    map.attributionControl.addAttribution(
        '<a href="https://www.openstreetmap.org/copyright">Map data copyright</a>'
    );

    eventLayer = L.layerGroup().addTo(map);
    savedLayer = L.layerGroup().addTo(map);

}

// ==========================================
// CHART.JS STATISTICS
// ==========================================

function initializeChart() {

    if (typeof Chart === "undefined") {
        return;
    }

    const canvas = element("disaster-chart");

    disasterChart = new Chart(canvas, {

        type: "bar",

        data: {
            labels: [
                "Earthquakes",
                "Weather Alerts",
                "Natural Events"
            ],

            datasets: [{
                label: "Reported Records",
                data: [null, null, null],

                backgroundColor: [
                    colors.earthquake,
                    colors.weather,
                    colors.nature
                ],

                borderRadius: 6
            }]
        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }

        }

    });

}

function updateChart(earthquakes, weather, nature) {

    if (!disasterChart) {
        return;
    }

    disasterChart.data.datasets[0].data = [
        earthquakes,
        weather,
        nature
    ];

    disasterChart.update();

}

// ==========================================
// FETCH DISASTER DATA FROM BACKEND
// ==========================================

async function loadDisasterData() {

    const refreshButton = element("refresh-btn");

    refreshButton.disabled = true;
    refreshButton.textContent = "Loading...";

    element("last-updated").textContent =
        "Retrieving disaster information...";

    try {

        // Three Fetch API calls to our Node.js backend
        const results = await Promise.allSettled([
            apiRequest("/api/earthquakes"),
            apiRequest("/api/weather-alerts"),
            apiRequest("/api/natural-events")
        ]);

        let earthquakes = [];
        let weather = [];
        let nature = [];

        let earthquakeCount = null;
        let weatherCount = null;
        let natureCount = null;

        const failedSources = [];

        // Earthquake data
        if (
            results[0].status === "fulfilled" &&
            Array.isArray(results[0].value?.features)
        ) {

            earthquakes = results[0].value.features.map(
                formatEarthquake
            );

            earthquakeCount = earthquakes.length;

        } else {
            failedSources.push("USGS");
        }

        // Weather alert data
        if (
            results[1].status === "fulfilled" &&
            Array.isArray(results[1].value?.features)
        ) {

            // Exclude test messages and canceled alerts
            weather = results[1].value.features
                .filter(function (event) {
                    return event.properties?.status === "Actual" &&
                        event.properties?.messageType !== "Cancel";
                })
                .map(formatWeather);

            weatherCount = weather.length;

        } else {
            failedSources.push("National Weather Service");
        }

        // NASA natural event data
        if (
            results[2].status === "fulfilled" &&
            Array.isArray(results[2].value?.events)
        ) {

            nature = results[2].value.events.map(
                formatNaturalEvent
            );

            natureCount = nature.length;

        } else {
            failedSources.push("NASA EONET");
        }

        allEvents = [
            ...earthquakes,
            ...weather,
            ...nature
        ];

        // Update statistics cards
        element("earthquake-count").textContent =
            earthquakeCount ?? "N/A";

        element("weather-count").textContent =
            weatherCount ?? "N/A";

        element("nature-count").textContent =
            natureCount ?? "N/A";

        // Update Chart.js
        updateChart(
            earthquakeCount,
            weatherCount,
            natureCount
        );

        // Update map and event list
        applyFilters();

        const currentTime = new Date().toLocaleString();

        if (failedSources.length > 0) {

            element("last-updated").textContent =
                "Unavailable sources: " +
                failedSources.join(", ") +
                ". Last request: " + currentTime;

        } else {

            element("last-updated").textContent =
                "Data retrieved: " + currentTime;

        }

    } catch (error) {

        console.error("Dashboard error:", error);

        element("last-updated").textContent =
            "Unable to load disaster data. Please try again.";

    } finally {

        refreshButton.disabled = false;
        refreshButton.textContent = "Refresh Data";

    }

}

// ==========================================
// FORMAT USGS EARTHQUAKES
// ==========================================

function formatEarthquake(feature) {

    const properties = feature.properties || {};
    const geometry = feature.geometry;

    const depth = geometry?.coordinates?.[2];

    return {

        id: feature.id,

        type: "earthquake",

        category: "Earthquake",

        title: properties.title ||
            properties.place ||
            "Earthquake",

        location: properties.place ||
            "Unknown location",

        description:
            "Magnitude: " + (properties.mag ?? "Unknown") +
            " | Depth: " +
            (typeof depth === "number"
                ? depth.toFixed(2) + " km"
                : "Unknown"),

        date: properties.time,

        geometry: geometry,

        source: "USGS",

        url: properties.url

    };

}

// ==========================================
// FORMAT WEATHER ALERTS
// ==========================================

function formatWeather(feature) {

    const properties = feature.properties || {};

    return {

        id: feature.id,

        type: "weather",

        category: properties.event ||
            "Weather Alert",

        title: properties.headline ||
            properties.event ||
            "Weather Alert",

        location: properties.areaDesc ||
            "Unknown area",

        description:
            "Severity: " + (properties.severity || "Unknown") +
            " | Urgency: " + (properties.urgency || "Unknown"),

        date: properties.sent,

        geometry: feature.geometry,

        source: "National Weather Service",

        url: "https://www.weather.gov/"

    };

}

// ==========================================
// FORMAT NASA NATURAL EVENTS
// ==========================================

function formatNaturalEvent(event) {

    const geometries = Array.isArray(event.geometry)
        ? event.geometry
        : [];

    const latestGeometry = geometries
        .slice()
        .sort(function (a, b) {
            return new Date(b.date) - new Date(a.date);
        })[0];

    const categories = Array.isArray(event.categories)
        ? event.categories
        : [];

    const category = categories
        .map(function (item) {
            return item.title;
        })
        .join(", ") || "Natural Event";

    const isWildfire = categories.some(function (item) {
        return item.id === "wildfires";
    });

    return {

        id: event.id,

        type: "nature",

        category: category,

        wildfire: isWildfire,

        title: event.title || "Natural Event",

        location: event.title || "Unknown location",

        description: event.description ||
            "Category: " + category,

        date: latestGeometry?.date,

        geometry: latestGeometry
            ? {
                type: latestGeometry.type,
                coordinates: latestGeometry.coordinates
            }
            : null,

        source: "NASA EONET",

        url: event.link

    };

}

// ==========================================
// SEARCH AND FILTER EVENTS
// ==========================================

function applyFilters() {

    const search = element("search-input")
        .value.trim().toLowerCase();

    const category = element("category-filter").value;

    filteredEvents = allEvents.filter(function (event) {

        const searchableText = [
            event.title,
            event.location,
            event.category,
            event.description,
            event.source
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(search);

        let matchesCategory = false;

        if (category === "all") {

            matchesCategory = true;

        } else if (category === "wildfire") {

            matchesCategory = event.wildfire === true;

        } else {

            matchesCategory = event.type === category;

        }

        return matchesSearch && matchesCategory;

    });

    visibleEvents = 25;

    element("filter-status").textContent =
        "Showing " + filteredEvents.length +
        " of " + allEvents.length + " loaded records.";

    renderMap();
    renderEventList();

}

function resetFilters() {

    element("search-input").value = "";
    element("category-filter").value = "all";

    applyFilters();

}

// ==========================================
// MAP EVENT MARKERS
// ==========================================

function createEventMapLayer(event) {

    const color = colors[event.type];

    return L.geoJSON(
        {
            type: "Feature",
            properties: {},
            geometry: event.geometry
        },
        {
            style: {
                color: color,
                weight: 2,
                fillOpacity: 0.15
            },

            pointToLayer: function (feature, latlng) {

                return L.circleMarker(latlng, {

                    radius: event.type === "earthquake" ? 5 : 7,
                    color: color,
                    fillColor: color,
                    fillOpacity: 0.8,
                    weight: 1

                });

            }
        }
    );

}

function renderMap() {

    if (!map || !eventLayer) {
        return;
    }

    eventLayer.clearLayers();

    filteredEvents.forEach(function (event) {

        if (!event.geometry) {
            return;
        }

        try {

            const layer = createEventMapLayer(event);

            // Create popup safely using DOM elements
            const popup = document.createElement("div");

            const heading = document.createElement("strong");
            heading.textContent = event.title;

            const location = document.createElement("p");
            location.textContent = event.location;

            const description = document.createElement("p");
            description.textContent = event.description;

            const source = document.createElement("small");
            source.textContent = "Source: " + event.source;

            popup.append(
                heading,
                location,
                description,
                source
            );

            layer.bindPopup(popup);
            layer.addTo(eventLayer);

        } catch (error) {

            console.warn(
                "Unable to map event:",
                event.id
            );

        }

    });

}

// ==========================================
// DISPLAY DISASTER EVENT LIST
// ==========================================

function renderEventList() {

    const eventList = element("event-list");

    eventList.replaceChildren();

    element("events-status").textContent =
        "Displaying " +
        Math.min(visibleEvents, filteredEvents.length) +
        " of " + filteredEvents.length + " matching records.";

    if (filteredEvents.length === 0) {

        const item = document.createElement("li");

        item.textContent =
            "No loaded events match your filters.";

        eventList.appendChild(item);

    }

    filteredEvents
        .slice(0, visibleEvents)
        .forEach(function (event) {

            const item = document.createElement("li");

            const heading = document.createElement("strong");
            heading.textContent = event.title;
            heading.style.color = colors[event.type];

            const details = document.createElement("p");
            details.textContent =
                event.location + " | " + event.description;

            const source = document.createElement("p");
            source.className = "status";

            source.textContent =
                event.category + " | " +
                event.source + " | " +
                formatDate(event.date);

            item.append(heading, details, source);

            // View event on map
            if (map && event.geometry) {

                const mapButton = document.createElement("button");

                mapButton.type = "button";
                mapButton.textContent = "View on Map";

                mapButton.addEventListener("click", function () {

                    try {

                        const layer = createEventMapLayer(event);
                        const bounds = layer.getBounds();

                        if (bounds.isValid()) {

                            map.fitBounds(bounds, {
                                maxZoom: 7,
                                padding: [20, 20]
                            });

                            element("map").scrollIntoView({
                                behavior: "smooth",
                                block: "center"
                            });

                        }

                    } catch (error) {

                        console.warn("Invalid event geometry");

                    }

                });

                item.appendChild(mapButton);

            }

            eventList.appendChild(item);

        });

    element("load-more-btn").hidden =
        visibleEvents >= filteredEvents.length;

}

function formatDate(value) {

    if (value === null || value === undefined) {
        return "Date unavailable";
    }

    const date = new Date(value);

    return Number.isNaN(date.getTime())
        ? "Date unavailable"
        : date.toLocaleString();

}

// ==========================================
// SUPABASE GET - RETRIEVE SAVED LOCATIONS
// ==========================================

async function loadSavedLocations() {

    const list = element("saved-locations");

    try {

        // Fourth Fetch API call
        savedLocations = await apiRequest(
            "/api/saved-locations"
        );

        if (!Array.isArray(savedLocations)) {
            throw new Error("Invalid database response");
        }

        renderSavedLocations();

        return true;

    } catch (error) {

        console.error("Saved locations error:", error);

        list.replaceChildren();

        const item = document.createElement("li");
        item.textContent = "Unable to retrieve saved locations.";

        list.appendChild(item);

        return false;

    }

}

// ==========================================
// DISPLAY SAVED LOCATIONS
// ==========================================

function renderSavedLocations() {

    const list = element("saved-locations");

    list.replaceChildren();

    if (savedLayer) {
        savedLayer.clearLayers();
    }

    if (savedLocations.length === 0) {

        const item = document.createElement("li");
        item.textContent = "No saved locations yet.";

        list.appendChild(item);

        return;

    }

    savedLocations.forEach(function (location) {

        const latitude = Number(location.latitude);
        const longitude = Number(location.longitude);

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {
            return;
        }

        const item = document.createElement("li");

        const name = document.createElement("strong");
        name.textContent = location.location_name;

        const coordinates = document.createElement("p");
        coordinates.className = "status";

        coordinates.textContent =
            "Latitude: " + latitude.toFixed(4) +
            " | Longitude: " + longitude.toFixed(4);

        item.append(name, coordinates);

        if (map && savedLayer) {

            const marker = L.circleMarker(
                [latitude, longitude],
                {
                    radius: 8,
                    color: "#15803d",
                    fillColor: "#22c55e",
                    fillOpacity: 0.9
                }
            );

            const popup = document.createElement("strong");
            popup.textContent = location.location_name;

            marker.bindPopup(popup);
            marker.addTo(savedLayer);

            const viewButton = document.createElement("button");

            viewButton.type = "button";
            viewButton.textContent = "View on Map";

            viewButton.addEventListener("click", function () {

                map.setView([latitude, longitude], 8);

                marker.openPopup();

                element("map").scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            });

            item.appendChild(viewButton);

        }

        list.appendChild(item);

    });

}

// ==========================================
// SUPABASE POST - SAVE NEW LOCATION
// ==========================================

async function saveLocation(event) {

    event.preventDefault();

    const city = element("city-select").value;
    const status = element("save-status");
    const button = element("save-location-btn");

    if (!Object.hasOwn(cities, city)) {

        status.textContent = "Please select a city.";

        return;

    }

    const alreadySaved = savedLocations.some(
        function (location) {

            return location.location_name.toLowerCase() ===
                city.toLowerCase();

        }
    );

    if (alreadySaved) {

        status.textContent = city + " is already saved.";

        return;

    }

    const coordinates = cities[city];

    button.disabled = true;
    button.textContent = "Saving...";

    status.textContent = "";

    try {

        // Fifth Fetch API call
        await apiRequest("/api/saved-locations", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                location_name: city,

                latitude: coordinates[0],

                longitude: coordinates[1]

            })

        });

        const loaded = await loadSavedLocations();

        status.textContent = loaded
            ? city + " saved successfully!"
            : city + " saved. Refresh to retrieve the list.";

        element("city-select").value = "";

    } catch (error) {

        console.error("Save location error:", error);

        status.textContent =
            "Unable to save location: " + error.message;

    } finally {

        button.disabled = false;
        button.textContent = "Save Location";

    }

}
