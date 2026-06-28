async function getWeather(){
    
try{
const city = document.getElementById("cityInput").value;

const apiKey="YOUR_API_KEY";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;



const response = await fetch(url);

const data = await response.json();
console.log(data);



const result = `
<h2>City Name:${data.name}</h2>
<p>CountryCode: ${data.sys.country}</p>
<p>Clouds: ${data.clouds.all}%</p>
<p> Temperature: ${data.main.temp} °C</p>
<p>Latitude:${data.coord.lat}</p>
<p>Longitude:${data.coord.lon}</p>
<p>Weather: ${data.weather[0].description}</p>
<p> Humidity: ${data.main.humidity}%</p>
<p> Wind Speed: ${data.wind.speed} m/s</p>`;

document.getElementById("weatherResult").innerHTML = result;

}
catch(error){
    alert("CITY NOT FOUND");

}
}