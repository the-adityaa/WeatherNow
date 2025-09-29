const apiKey = "641699dba86157a7ebe76edc8cd84559";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    let sunrise = new Date(data.sys.sunrise * 1000);
    let sunset = new Date(data.sys.sunset * 1000);
    document.querySelector(".sunrise").innerHTML = sunrise.toLocaleTimeString(
      [], 
      { hour: "2-digit", minute: "2-digit"
    });
    document.querySelector(".sunset").innerHTML = sunset.toLocaleTimeString(
      [],
      { hour: "2-digit", minute: "2-digit" }
    );


      if (data.dt >= data.sys.sunrise && data.dt <= data.sys.sunset) {
      // Day mode
      if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "weather-img/clouds.png";
        
      } else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "weather-img/sun.png"; // Sun for day
        
      } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "weather-img/rain.png";
        
      } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "weather-img/drizzle.png";
        
      } else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "weather-img/mist.png";
      }

      document.querySelector(".card").style.background =
        "linear-gradient(135deg, #00e9fe, #5b548a)";
    } else {
      // Night mode
      weatherIcon.src = "weather-img/moon.png"; // moon icon for night
      document.querySelector(".card").style.background =
        "linear-gradient(135deg, #0b3d91, #000)";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";

  }
}

searchBtn.addEventListener("click", ()=>{
  checkWeather(searchBox.value);
})
searchBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkWeather(searchBox.value);
  }
});


// Check weather from here
checkWeather("Delhi"); // ye default show krta rahega