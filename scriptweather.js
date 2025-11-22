const apiKey = "6593fc53a399f2b4028e238ee82f81b3";

document.getElementById("searchBtn").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value.trim();
    if (city) {
        getWeather(city);
        getForecast(city);
    } else {
        alert("Please enter a city name!");
    }
});

async function getWeather(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        document.getElementById("weather").innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <p>${data.main.temp}°C</p>
            <p>Condition: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} km/h</p>
        `;
    } catch (error) {
        document.getElementById("weather").innerHTML = `<p>Error: ${error.message}</p>`;
    }
}

async function getForecast(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Forecast not available");
        }

        const data = await response.json();

        // Pick 1 forecast per day at 12:00:00
        let forecastHTML = "<h3>5-Day Forecast</h3>";
        const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

        dailyData.forEach(day => {
            const date = new Date(day.dt * 1000);
            forecastHTML += `
                <div>
                    <strong>${date.toDateString()}</strong>
                    <p>${day.main.temp}°C</p>
                    <p>${day.weather[0].description}</p>
                </div>
            `;
        });

        document.getElementById("forecast").innerHTML = forecastHTML;
    } catch (error) {
        document.getElementById("forecast").innerHTML = `<p>Error: ${error.message}</p>`;
    }
}