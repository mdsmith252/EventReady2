/* ========================================
   EVENTREADY - EVENT PLANNING APPLICATION
======================================== */


/* ========================================
   EQUIPMENT CALCULATION FUNCTIONS
======================================== */

// Calculate the number of chairs needed
function calculateChairs(guestCount) {
    return guestCount;
}


// Calculate the number of tables needed
function calculateTables(guestCount, seatingStyle) {

    switch (seatingStyle) {

        case "round":
            return Math.ceil(guestCount / 8);

        case "banquet":
            return Math.ceil(guestCount / 8);

        case "theater":
            return 0;

        case "cocktail":
            return Math.ceil(guestCount / 4);

        default:
            return Math.ceil(guestCount / 8);
    }
}


// Calculate estimated tent square footage
function calculateTentArea(guestCount, seatingStyle, extras = []) {

    let squareFeetPerGuest;

    switch (seatingStyle) {

        case "round":
            squareFeetPerGuest = 12;
            break;

        case "banquet":
            squareFeetPerGuest = 10;
            break;

        case "theater":
            squareFeetPerGuest = 8;
            break;

        case "cocktail":
            squareFeetPerGuest = 8;
            break;

        default:
            squareFeetPerGuest = 12;
    }

    let totalArea = guestCount * squareFeetPerGuest;

    if (extras.includes("dance-floor")) {
        totalArea += guestCount * 2;
    }

    if (extras.includes("food-service")) {
        totalArea += 200;
    }

    return totalArea;
}


// Recommend a standard tent size
function recommendTent(requiredArea) {

    const tentSizes = [
        { size: "10' x 20'", area: 200 },
        { size: "20' x 20'", area: 400 },
        { size: "20' x 40'", area: 800 },
        { size: "20' x 60'", area: 1200 },
        { size: "40' x 40'", area: 1600 },
        { size: "40' x 60'", area: 2400 },
        { size: "40' x 80'", area: 3200 },
        { size: "40' x 100'", area: 4000 }
    ];

    const recommendedTent = tentSizes.find(
        tent => tent.area >= requiredArea
    );

    return recommendedTent
        ? recommendedTent.size
        : "Custom tent configuration required";
}

/* ========================================
   EVENT PLANNER FORM
======================================== */

const eventForm = document.getElementById("event-form");
const equipmentResults = document.getElementById("equipment-results");
eventForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const guestCount = Number(
        document.getElementById("guest-count").value
    );

    const seatingStyle =
        document.getElementById("seating-style").value;

    const extras = Array.from(
        eventForm.querySelectorAll('input[type="checkbox"]:checked')
    ).map(checkbox => checkbox.id);

    // Validate guest count
    if (!Number.isInteger(guestCount) || guestCount <= 0) {
        alert("Please enter a valid guest count.");
        return;
    }

    // Generate equipment recommendations
    const chairs = calculateChairs(guestCount);

    const tables = calculateTables(
        guestCount,
        seatingStyle
    );

    const tentArea = calculateTentArea(
        guestCount,
        seatingStyle,
        extras
    );

    const tentSize = recommendTent(tentArea);

    displayEquipment(
        chairs,
        tables,
        tentArea,
        tentSize,
        extras
    );
const eventLocation = document.getElementById("event-location").value.trim();

const eventDate = document.getElementById("event-date").value;

loadEventWeather(eventLocation, eventDate);
});

/* ========================================
   DISPLAY EQUIPMENT RECOMMENDATIONS
======================================== */

function displayEquipment(
    chairs,
    tables,
    tentArea,
    tentSize,
    extras
) {

    const equipment = [
        {
            icon: "⛺",
            name: "Recommended Tent",
            quantity: tentSize,
            description: "Suggested tent configuration."
        },
        {
            icon: "📐",
            name: "Estimated Space",
            quantity: tentArea.toLocaleString() + " sq. ft.",
            description: "Estimated covered event space."
        },
        {
            icon: "🪑",
            name: "Guest Chairs",
            quantity: chairs,
            description: "One chair per expected guest."
        },
        {
            icon: "🍽️",
            name: "Guest Tables",
            quantity: tables,
            description: "Based on your seating arrangement."
        }
    ];

    const additionalEquipment = {
        "dance-floor": {
            icon: "💃",
            name: "Dance Floor",
            quantity: "Recommended",
            description: "Confirm dimensions with your rental provider."
        },
        "food-service": {
            icon: "🍴",
            name: "Buffet Tables",
            quantity: "2–4 Tables",
            description: "Preliminary allowance for food service."
        },
        "event-lighting": {
            icon: "💡",
            name: "Event Lighting",
            quantity: "Recommended",
            description: "Lighting for evening events."
        },
        "restrooms": {
            icon: "🚻",
            name: "Portable Restrooms",
            quantity: "Recommended",
            description: "Confirm capacity based on attendance and duration."
        },
        "power": {
            icon: "⚡",
            name: "Portable Power",
            quantity: "Recommended",
            description: "Generator sizing depends on electrical demand."
        },
        "sidewalls": {
            icon: "🛡️",
            name: "Tent Sidewalls",
            quantity: "Recommended",
            description: "Confirm suitability with your tent provider."
        }
    };

    extras.forEach(function (extra) {

        if (additionalEquipment[extra]) {
            equipment.push(additionalEquipment[extra]);
        }

    });

    equipmentResults.innerHTML = `
        <div class="equipment-grid">
            ${equipment.map(item => `
                <article class="equipment-card">
                    <div class="equipment-icon">
                        ${item.icon}
                    </div>
                    <h3>${item.name}</h3>
                    <p class="equipment-quantity">
                        ${item.quantity}
                    </p>
                    <p>${item.description}</p>
                </article>
            `).join("")}
        </div>

        <p class="equipment-disclaimer">
            These recommendations are preliminary estimates.
            Consult a qualified event rental professional
            to confirm equipment quantities, site requirements,
            and safety considerations.
        </p>
    `;

    // Reveal equipment recommendations
equipmentResults.hidden = false;
equipmentResults.style.display = "block";

// Update the original placeholder message
document.getElementById("equipment-status").textContent =
    "Your personalized equipment recommendations are ready.";

// Scroll to the equipment recommendations
equipmentResults.scrollIntoView({
    behavior: "smooth",
    block: "center"
});

}
/* ========================================
   LIVE WEATHER - GEOCODING API
======================================== */


async function getCoordinates(city) {

    const parts = city.split(",").map(part => part.trim());

    const cityName = parts[0];
    const stateInput = parts[1] || "";

    const stateNames = {
        AL: "Alabama",
        AK: "Alaska",
        AZ: "Arizona",
        AR: "Arkansas",
        CA: "California",
        CO: "Colorado",
        CT: "Connecticut",
        DE: "Delaware",
        FL: "Florida",
        GA: "Georgia",
        HI: "Hawaii",
        ID: "Idaho",
        IL: "Illinois",
        IN: "Indiana",
        IA: "Iowa",
        KS: "Kansas",
        KY: "Kentucky",
        LA: "Louisiana",
        ME: "Maine",
        MD: "Maryland",
        MA: "Massachusetts",
        MI: "Michigan",
        MN: "Minnesota",
        MS: "Mississippi",
        MO: "Missouri",
        MT: "Montana",
        NE: "Nebraska",
        NV: "Nevada",
        NH: "New Hampshire",
        NJ: "New Jersey",
        NM: "New Mexico",
        NY: "New York",
        NC: "North Carolina",
        ND: "North Dakota",
        OH: "Ohio",
        OK: "Oklahoma",
        OR: "Oregon",
        PA: "Pennsylvania",
        RI: "Rhode Island",
        SC: "South Carolina",
        SD: "South Dakota",
        TN: "Tennessee",
        TX: "Texas",
        UT: "Utah",
        VT: "Vermont",
        VA: "Virginia",
        WA: "Washington",
        WV: "West Virginia",
        WI: "Wisconsin",
        WY: "Wyoming",
        DC: "District of Columbia"
    };

    const stateName =
        stateNames[stateInput.toUpperCase()] || stateInput;

    const url =
        `https://geocoding-api.open-meteo.com/v1/search` +
        `?name=${encodeURIComponent(cityName)}` +
        `&count=100&language=en&format=json&countryCode=US`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to retrieve location data.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Location not found.");
    }

    const matches = data.results.filter(result =>
        result.name.toLowerCase() === cityName.toLowerCase() &&
        (!stateName ||
            result.admin1?.toLowerCase() === stateName.toLowerCase())
    );

    if (matches.length === 0) {
        throw new Error("No matching city and state found.");
    }

if (matches.length > 1 && !stateName) {
    throw new Error("Please enter your city and state.");
}

// Prioritize the most populated matching location
matches.sort((a, b) =>
    (b.population || 0) - (a.population || 0)
);

const location = matches[0];
    return {
        name: location.name,
        state: location.admin1,
        country: location.country,
        latitude: location.latitude,
        longitude: location.longitude
    };
}

    /* ========================================
   LIVE WEATHER - FORECAST API
======================================== */

async function getWeatherForecast(latitude, longitude, eventDate) {

    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${latitude}` +
        `&longitude=${longitude}` +
`&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,relative_humidity_2m_mean` +
        `&temperature_unit=fahrenheit` +
        `&wind_speed_unit=mph` +
        `&timezone=auto` +
        `&forecast_days=16`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to retrieve weather forecast.");
    }

    const data = await response.json();

    const dateIndex = data.daily.time.indexOf(eventDate);

    if (dateIndex === -1) {
        return null;
    }

    return {
        date: eventDate,
        weatherCode: data.daily.weather_code[dateIndex],
        highTemp: data.daily.temperature_2m_max[dateIndex],
        lowTemp: data.daily.temperature_2m_min[dateIndex],
        rainChance: data.daily.precipitation_probability_max[dateIndex],
        windSpeed: data.daily.wind_speed_10m_max[dateIndex],
windGusts: data.daily.wind_gusts_10m_max[dateIndex],
humidity: data.daily.relative_humidity_2m_mean[dateIndex]    };
}/* ========================================
   WEATHER CODE INTERPRETER
======================================== */

function getWeatherCondition(code) {

    const conditions = {
        0: { description: "Clear Skies", icon: "☀️" },
        1: { description: "Mostly Clear", icon: "🌤️" },
        2: { description: "Partly Cloudy", icon: "⛅" },
        3: { description: "Overcast", icon: "☁️" },
        45: { description: "Fog", icon: "🌫️" },
        48: { description: "Freezing Fog", icon: "🌫️" },
        51: { description: "Light Drizzle", icon: "🌦️" },
        53: { description: "Moderate Drizzle", icon: "🌦️" },
        55: { description: "Heavy Drizzle", icon: "🌧️" },
        56: { description: "Light Freezing Drizzle", icon: "🌧️" },
        57: { description: "Heavy Freezing Drizzle", icon: "🌧️" },
        61: { description: "Light Rain", icon: "🌧️" },
        63: { description: "Moderate Rain", icon: "🌧️" },
        65: { description: "Heavy Rain", icon: "🌧️" },
        66: { description: "Light Freezing Rain", icon: "🌧️" },
        67: { description: "Heavy Freezing Rain", icon: "🌧️" },
        71: { description: "Light Snow", icon: "🌨️" },
        73: { description: "Moderate Snow", icon: "🌨️" },
        75: { description: "Heavy Snow", icon: "❄️" },
        77: { description: "Snow Grains", icon: "❄️" },
        80: { description: "Light Rain Showers", icon: "🌦️" },
        81: { description: "Moderate Rain Showers", icon: "🌧️" },
        82: { description: "Heavy Rain Showers", icon: "🌧️" },
        85: { description: "Light Snow Showers", icon: "🌨️" },
        86: { description: "Heavy Snow Showers", icon: "❄️" },
        95: { description: "Thunderstorms", icon: "⛈️" },
        96: { description: "Thunderstorms with Hail", icon: "⛈️" },
        99: { description: "Thunderstorms with Heavy Hail", icon: "⛈️" }
    };

    return conditions[code] || {
        description: "Unknown Conditions",
        icon: "🌡️"
    };
}
/* ========================================
   WEATHER-BASED EVENT RECOMMENDATIONS
======================================== */

function getWeatherRecommendations(weather) {

    const recommendations = [];

    // Hot weather
    if (weather.highTemp >= 85) {
        recommendations.push(
            "Consider fans, shaded seating, and hydration stations."
        );
    }

    // Cold weather
    if (weather.lowTemp <= 50) {
        recommendations.push(
            "Consider approved event heating equipment and guest comfort measures."
        );
    }

    // Rain probability
    if (weather.rainChance >= 30) {
        recommendations.push(
            "Prepare a rain contingency plan and discuss weather protection with your rental provider."
        );
    }

    // Wind conditions
if (
    Math.round(weather.windSpeed) >= 15 ||
    Math.round(weather.windGusts) >= 25
) {        recommendations.push(
            "Elevated wind conditions are forecast. Consult your tent provider and review equipment limitations."
        );
    }

    // Thunderstorms
    if ([95, 96, 99].includes(weather.weatherCode)) {
        recommendations.push(
            "Thunderstorms are forecast. Establish an evacuation plan and identify a substantial indoor shelter."
        );
    }

    // Freezing temperatures
    if (weather.lowTemp <= 32) {
        recommendations.push(
            "Freezing temperatures are possible. Protect water lines and temperature-sensitive equipment."
        );
    }

    // General recommendations
    if (recommendations.length === 0) {
        recommendations.push(
            "No specific weather preparation triggers were identified in the current forecast."
        );
    }

    recommendations.push(
        "Continue monitoring weather forecasts and official alerts leading up to your event."
    );

    return recommendations;
}
/* ========================================
   DISPLAY WEATHER RESULTS
======================================== */

function displayWeather(location, weather) {

    const condition = getWeatherCondition(weather.weatherCode);
    const recommendations = getWeatherRecommendations(weather);

    const formatMetric = (value, unit) =>
        value == null ? "Unavailable" : `${Math.round(value)}${unit}`;

    document.getElementById("weather-location").textContent =
        [location.name, location.state, location.country]
            .filter(Boolean).join(", ");

    document.getElementById("weather-date").textContent =
        new Date(weather.date + "T12:00:00").toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );

    document.getElementById("weather-temperature").textContent =
        `High: ${formatMetric(weather.highTemp, "°F")} / Low: ${formatMetric(weather.lowTemp, "°F")}`;

    document.getElementById("weather-condition").textContent =
        condition.description;

    document.getElementById("weather-icon").textContent =
        condition.icon;

    document.getElementById("rain-probability").textContent =
        formatMetric(weather.rainChance, "%");

    document.getElementById("wind-speed").textContent =
        formatMetric(weather.windSpeed, " mph");

    document.getElementById("wind-gusts").textContent =
        formatMetric(weather.windGusts, " mph");

    document.getElementById("humidity").textContent =
        formatMetric(weather.humidity, "%");

    const weatherTips = document.getElementById("weather-tips");

    weatherTips.innerHTML = "";

    recommendations.forEach(function(recommendation) {

        const listItem = document.createElement("li");

        listItem.textContent = recommendation;

        weatherTips.appendChild(listItem);
    });

    document.getElementById("weather-status").textContent =
        "Your daily event weather forecast is ready.";

    document.getElementById("weather-results").hidden = false;

    document.getElementById("weather-results").style.display = "block";
}
/* ========================================
   MAIN WEATHER PLANNING FUNCTION
======================================== */

let weatherRequestId = 0;

async function loadEventWeather(city, eventDate) {

    const requestId = ++weatherRequestId;

    const weatherStatus = document.getElementById("weather-status");
    const weatherResults = document.getElementById("weather-results");

    weatherResults.hidden = true;
    weatherResults.style.display = "none";

    weatherStatus.textContent =
        "Retrieving your event weather forecast...";

    try {

        const location = await getCoordinates(city);

        const weather = await getWeatherForecast(
            location.latitude,
            location.longitude,
            eventDate
        );

        if (requestId !== weatherRequestId) {
            return;
        }

        if (!weather) {

            weatherStatus.textContent =
                "A forecast is not available for your selected date. Please check again within 16 days of your event.";

            return;
        }

        displayWeather(location, weather);

    } catch (error) {

        if (requestId !== weatherRequestId) {
            return;
        }

        weatherStatus.textContent =
            "Unable to retrieve weather information. Please verify your location and try again.";

        console.error("Weather API Error:", error);
    }
}
/* ========================================
   INTERACTIVE EVENT PLANNING CHECKLIST
======================================== */

const checklistTasks = document.querySelectorAll(
    '#checklist-items input[type="checkbox"]'
);

const checklistProgress = document.getElementById(
    "checklist-progress"
);

const progressPercentage = document.getElementById(
    "progress-percentage"
);

const progressText = document.getElementById(
    "progress-text"
);

/* Update Checklist Progress */

function updateChecklistProgress() {

    const totalTasks = checklistTasks.length;

    const completedTasks = Array.from(checklistTasks)
        .filter(task => task.checked).length;

    const percentage = totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    checklistProgress.value = percentage;

    progressPercentage.textContent = `${percentage}%`;

    progressText.textContent =
        `${completedTasks} of ${totalTasks} tasks completed`;

    if (percentage === 100) {
        progressText.textContent =
            "Congratulations! All planning tasks completed!";
    }

    checklistTasks.forEach(function(task) {

        task.closest(".checklist-item").classList.toggle(
            "completed",
            task.checked
        );

    });
}

/* Listen for Checkbox Changes */

checklistTasks.forEach(function(task) {

    task.addEventListener(
        "change",
        updateChecklistProgress
    );

});

/* Initialize Progress */

updateChecklistProgress();

/* ========================================
   SAVE AND RESTORE CHECKLIST PROGRESS
======================================== */

const saveChecklistBtn = document.getElementById(
    "save-checklist-btn"
);

const resetChecklistBtn = document.getElementById(
    "reset-checklist-btn"
);

/* Save Checklist */

saveChecklistBtn.addEventListener("click", function() {

    const savedTasks = Array.from(checklistTasks)
        .filter(task => task.checked)
        .map(task => task.id);

    try {

        localStorage.setItem(
            "eventReadyChecklist",
            JSON.stringify(savedTasks)
        );

        alert("Your checklist progress has been saved!");

    } catch (error) {

        alert("Unable to save your checklist progress.");

    }

});

/* Restore Saved Checklist */

function restoreChecklistProgress() {

    try {

        const savedTasks = JSON.parse(
            localStorage.getItem("eventReadyChecklist") || "[]"
        );

        checklistTasks.forEach(function(task) {

            task.checked = savedTasks.includes(task.id);

        });

    } catch (error) {

        console.error("Unable to restore checklist:", error);

    }

    updateChecklistProgress();
}

restoreChecklistProgress();

/* Reset Checklist */

resetChecklistBtn.addEventListener("click", function() {

    const confirmed = confirm(
        "Are you sure you want to reset your checklist?"
    );

    if (!confirmed) {
        return;
    }

    try {

        localStorage.removeItem("eventReadyChecklist");

        checklistTasks.forEach(function(task) {

            task.checked = false;

        });

        updateChecklistProgress();

        alert("Your checklist has been reset.");

    } catch (error) {

        alert("Unable to reset your saved checklist.");

    }

});

/* ========================================
   CONTACT FORM FUNCTIONALITY
======================================== */

const contactForm = document.getElementById("contact-form");

const contactStatus = document.getElementById("contact-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();

    const email = document.getElementById("contact-email").value.trim();

    const subject = document.getElementById("contact-subject").value;

    const message = document.getElementById("contact-message").value.trim();

    /* Validate Required Fields */

    if (!name || !email || !subject || !message) {

        contactStatus.textContent =
            "Please complete all required fields.";

        contactStatus.className = "contact-error";

        return;
    }

    /* Validate Email Address */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        contactStatus.textContent =
            "Please enter a valid email address.";

        contactStatus.className = "contact-error";

        return;
    }

    /* Display Confirmation */

    contactStatus.textContent =
        `Thank you, ${name}! Your demonstration message was successfully validated.`;

    contactStatus.className = "contact-success";

    /* Clear Form */

    contactForm.reset();

});



