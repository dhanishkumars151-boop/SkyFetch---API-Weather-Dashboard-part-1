const apiKey = "YOUR_API_KEY";

function getWeather(city){

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

axios.get(url)

.then(function(response){

const data = response.data;

console.log("Weather Data:", data);

displayWeather(data);

})

.catch(function(error){

console.error("Error fetching weather:", error);

});

}


function displayWeather(data){

const cityName = data.name;
const temp = data.main.temp;
const description = data.weather[0].description;
const icon = data.weather[0].icon;

document.getElementById("city").innerText = cityName;
document.getElementById("temp").innerText = temp + " °C";
document.getElementById("desc").innerText = description;

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

}


// Hardcoded city
getWeather("London");