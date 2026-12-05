const dateObject = document.querySelector(".date-object");
const timeObject = document.querySelector(".time-object");
const weatherObject = document.querySelector(".weather-object");

function updateDateTime() {
    if (!dateObject || !timeObject) {
        return;
    }

    const now = new Date();
    dateObject.textContent = "Date : " + now.toDateString();
    timeObject.textContent = "Time : " + now.toLocaleTimeString();
}

if (dateObject && timeObject) {
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

function setWeather(text) {
    if (weatherObject) {
        weatherObject.textContent = text;
    }
}

async function loadWeather(position) {
    const { latitude, longitude } = position.coords;
    const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}` +
        `&longitude=${longitude}&current=temperature_2m&forecast_days=1`;

    try {
        const response = await fetch(weatherUrl);

        if (!response.ok) {
            throw new Error(`Weather request failed: ${response.status}`);
        }

        const data = await response.json();
        const temperature = Math.round(data.current.temperature_2m);
        setWeather(`Temperature: ${temperature}°C`);
    } catch (error) {
        console.error("Weather error:", error);
        setWeather("Weather unavailable");
    }
}

if (weatherObject) {
    if (!navigator.geolocation) {
        setWeather("Weather unavailable");
    } else {
        navigator.geolocation.getCurrentPosition(
            loadWeather,
            (error) => {
                console.warn("Location unavailable:", error.message);
                setWeather("Weather unavailable");
            },
            { timeout: 8000, maximumAge: 600000 }
        );
    }
}
