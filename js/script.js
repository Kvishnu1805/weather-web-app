const apiKey = "e593c47ae4d6d935057176c144414220";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric";

const searchBox=document.querySelector(".search input");
const seaerchBtn=document.querySelector(".search button");

async function weatherCheck(city) {
    var responce=await fetch(apiurl+`&q=${city}`+`&appid=${apiKey}`);

    if(responce.status == 404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
    }
    else{
        var data=await responce.json();
        console.log(data)


        document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°c";
        document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
        document.querySelector(".wind").innerHTML=data.wind.speed + "km/h";
        document.querySelector(".scenario").innerHTML=data.weather[0].main;

        let weatherImage= data.weather[0].main;
        const displayImage=document.querySelector(".weather-icon");

        if(weatherImage=="Clear"){
            displayImage.src="images/clear.png";
        }
        else if (weatherImage=="Clouds"){
            displayImage.src="images/clouds.png";
        }
        else if (weatherImage=="Drizzle"){
            displayImage.src="images/drizzle.png";
        }
        else if (weatherImage=="Humidity"){
            displayImage.src="images/humidity.png";
        }
        else if (weatherImage=="Mist"){
            displayImage.src="images/mist.png";
        }
        else if (weatherImage=="Rain"){
            displayImage.src="images/rain.png";
        }
        else if (weatherImage=="Snow"){
            displayImage.src="images/snow.png";
        }
        else if (weatherImage=="Wind"){
            displayImage.src="images/wind.png";
        }

        document.querySelector(".weather").style.display="block";
        document.querySelector(".error").style.display="none";
    }
}

seaerchBtn.addEventListener("click",()=>{
    weatherCheck(searchBox.value);
    console.log("fetching details...")
})


