const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const apiKey = "267db913946b4148ea4577d06a0e7de6";

weatherForm.addEventListener('submit', async event =>{
    event.preventDefault();  //prevents the page from refreshing
    const city = cityInput.value; //gets the value of form

    if(city){
        try{
            const weatherData = await getWeatherdata(city);
            displayWeatherData(weatherData);
        }
        catch(error){
            console.error(error);
            displayError(error);
        } 
    }
    else{
        displayError("Please enter a city name."); //if city is empty it returns flase
    }
});

function checkStatus(){
    if(!navigator.onLine){
        Window.alert("You are offline. Please check your internet connection.");
    }
}

async function getWeatherdata(city){
    const apiUrl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const response = await fetch(apiUrl);

    if(!response.ok){
        throw new Error("City not found. Please enter a valid city name.");
    }

    return await response.json();
}

function displayWeatherData(data){
    console.log(data);
    const {name: city, 
        sys: {sunset,sunrise},
        main: {temp, humidity}, 
        weather: [{description}]} = data;

    card.innerHTML = '';        
    card.style.display = 'flex';
    const cityElement = document.createElement('p');
    const temperatureElement = document.createElement('p');
    const humidityElement = document.createElement('p');
    const descriptionElement = document.createElement('p');
    const sunriseElement = document.createElement('p');
    const sunsetElement = document.createElement('p');

    cityElement.textContent = city;
    temperatureElement.textContent = `Temperature: ${(temp - 273.15).toFixed(2)}°C`;
    humidityElement.textContent = `Humidity: ${humidity}%`;
    descriptionElement.textContent = `Description: ${description}`;
    sunriseElement.textContent = `Sunrise: ${new Date(sunrise * 1000).toLocaleTimeString()}`;
    sunsetElement.textContent = `Sunset: ${new Date(sunset * 1000).toLocaleTimeString()}`;

    card.appendChild(cityElement);
    card.appendChild(temperatureElement);
    card.appendChild(humidityElement);
    card.appendChild(descriptionElement);
    card.appendChild(sunriseElement);
    card.appendChild(sunsetElement);
    cityElement.classList.add('city');
    temperatureElement.classList.add('temperature');
    humidityElement.classList.add('humidity');
    descriptionElement.classList.add('description');
    sunriseElement.classList.add('description');    
    sunsetElement.classList.add('description');

    changeBackground(descriptionElement);
}

function changeBackground(descriptionElement){
    const weather= descriptionElement.textContent.toLowerCase();

    if(weather.includes('clear')){
        document.body.style.background="linear-gradient(to bottom, blue, lightblue)";

    }
    else if (weather.includes("rain")) {
        document.body.style.background =
            "linear-gradient(to bottom, #4B79A1, #283E51)";
    }
    else if (weather.includes("clear")) {
        document.body.style.background =
            "linear-gradient(to bottom, #f7971e, #ffd200)";
    }
    else if (weather.includes("clouds") || weather.includes("overcast clouds")) {
        document.body.style.background =
            "linear-gradient(to bottom, #bdc3c7, #2c3e50)";
    }
    else if (weather.includes("snow")) {
        document.body.style.background =
            "linear-gradient(to bottom, #83a4d4, #b6fbff)";
    }
    else if (weather.includes("thunderstorm")) {
        document.body.style.background =
            "linear-gradient(to bottom, #141E30, #243B55)";
    }
    else if (weather.includes("mist") || weather.includes("fog")) {
        document.body.style.background =
            "linear-gradient(to bottom, #606c88, #3f4c6b)";
    }
    else if (weather.includes("haze")) {
        document.body.style.background =
            "linear-gradient(to bottom, #3E5151, #DECBA4)";
    }
    else if (weather.includes("drizzle")) {
        document.body.style.background =
            "linear-gradient(to bottom, #89f7fe, #66a6ff)";
    }
    else if (weather.includes("smoke")) {
        document.body.style.background =
            "linear-gradient(to bottom, #56ab2f, #a8e063)";
    }
    else if (weather.includes("dust") || weather.includes("sand")) {
        document.body.style.background =
            "linear-gradient(to bottom, #b79891, #94716b)";
    }
    else if(weather.includes("ash")){
        document.body.style.background =
            "linear-gradient(to bottom, #e0eafc, #cfdef3)";
    }
    else if(weather.includes("squall") || weather.includes("tornado")){
        document.body.style.background =
            "linear-gradient(to bottom, #bdc3c7, #2c3e50)";
    }
}

function displayError(error){
    const errorDisplay = document.createElement('p');
    errorDisplay.textContent = error;
    errorDisplay.classList.add('error');

    card.textContent = '';
    card.style.display = 'flex';
    card.appendChild(errorDisplay);
}