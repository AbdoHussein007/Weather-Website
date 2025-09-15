//selecting elements
var cardOne = document.querySelector('.card-1');
var cardTwo = document.querySelector('.card-2');
var cardThree = document.querySelector('.card-3');
var searchInput = document.querySelector('#searchInput');

// array of cities
var allCities = {};

// call the API
async function getCity(city) {
    try{
        var response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=d3fcaa2e695b487d8f1101134251309&q=${city}&days=3`);
        var data = await response.json();
        allCities = data
        display();
    }catch{
        console.log('erooor')
    }
}


// display cities info function
function display(){
    var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

    // current day
    var today = new Date(allCities.forecast.forecastday[0].date);
    var cartoona = `<div class="card-header d-flex justify-content-between">
                        <p>${days[today.getDay()]}</p>
                        <p>${today.getDate()} ${months[today.getMonth()]}</p>
                    </div>
                    <div class="card-body">
                        <p>${allCities.location.name}</p>
                        <p class="fs-1 fw-bold">${allCities.current.temp_c}°C</p>
                        <img src="${allCities.current.condition.icon}" alt="">
                        <p class="text-info">${allCities.current.condition.text}</p>
                        <div class="d-flex justify-content-between mt-3">
                            <p><img src="images/icon-umberella.png" alt=""> 20%</p>
                            <p><img src="images/icon-wind.png" alt=""> 18km/h</p>
                            <p><img src="images/icon-compass.png" alt=""> East</p>
                        </div>
                    </div>`
                    cardOne.innerHTML=cartoona

    //day two
    var today = new Date(allCities.forecast.forecastday[1].date);
    var cartoona = `<div class="card-header d-flex justify-content-center">
                        <p>${days[today.getDay()]}</p>
                    </div>
                    <div class="card-body d-flex flex-column justify-content-center align-items-center">
                        <img src="${allCities.forecast.forecastday[1].day.condition.icon}" class="mb-4" width="50px" alt="">
                        <p class="fs-4 fw-bold">${allCities.forecast.forecastday[1].day.maxtemp_c}°C</p>
                        <p class="mb-4">${allCities.forecast.forecastday[1].day.mintemp_c}°C</p>
                        <p class="mb-4">${allCities.forecast.forecastday[1].day.condition.text}</p>
                    </div>`
                    cardTwo.innerHTML=cartoona


    // day three
    var today = new Date(allCities.forecast.forecastday[2].date);
    var cartoona = `<div class="card-header d-flex justify-content-center">
                        <p>${days[today.getDay()]}</p>
                    </div>
                    <div class="card-body d-flex flex-column justify-content-center align-items-center">
                        <img src="${allCities.forecast.forecastday[2].day.condition.icon}" class="mb-4" width="50px" alt="">
                        <p class="fs-4 fw-bold">${allCities.forecast.forecastday[2].day.maxtemp_c}°C</p>
                        <p class="mb-4">${allCities.forecast.forecastday[2].day.mintemp_c}°C</p>
                        <p class="mb-4">${allCities.forecast.forecastday[2].day.condition.text}</p>
                    </div>`
                    cardThree.innerHTML=cartoona
    }


getCity('cairo');



// search function
searchInput.addEventListener("input", function(){
    var cityName = searchInput.value.trim();
    if(cityName.length > 2){
        getCity(cityName);
    }
});