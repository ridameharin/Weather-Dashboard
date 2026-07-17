const loading=document.getElementById("loading")
const favouritesList=document.getElementById("favouritesList")
const cityname=document.getElementById("cityname")
const temperature=document.getElementById("temperature")
const feelslike=document.getElementById("feelslike")
const humidity=document.getElementById("humidity")
const windspeed=document.getElementById("windspeed")
const description=document.getElementById("description")
const Btn3=document.getElementById("Btn3")
const favouritesection=document.getElementById("favouritesection")
const heading1=document.getElementById("heading1")
const heading2=document.getElementById("heading2")


const Btn1=document.getElementById("Btn1");
let darkmode=false;

const errorMsg=document.getElementById("errorMsg")
const cityInput=document.getElementById("cityInput")
const Btn2=document.getElementById("Btn2")
const weatherCard=document.getElementById("weatherCard")
const weatherIcon=document.getElementById("weatherIcon")


const ApiKey="4aa57f697845b39c62917135579df698";
//const errorMsg=document.getElementById("errorMsg")
async function getWeather(city) {
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ApiKey}&units=metric`;
    errorMsg.style.display="none";
    try{

        const res=await fetch(url);

        if(!res.ok){
            throw new Error("Not Found")
        }
        const data=await res.json();
        console.log(data);

        return {
            city:data.name,
            temp:Math.round(data.main.temp),
            feelslike:Math.round(data.main.feels_like),
            description:data.weather[0].description,
            humidity:data.main.humidity,
            windspeed:data.wind.speed,
            icon:data.weather[0].icon
        };
        
    }catch(error){
        errorMsg.style.display="block";
        errorMsg.textContent="City Not Found";

        weatherCard.style.display="none";
        return null;
    }
    //finally

}

function updateClr(){
    //const color=document.body.style.backgroundImage.includes("night.jpg")
    const color=darkmode ?"white":"black";

    cityname.style.color=color;
    temperature.style.color=color;
    feelslike.style.color=color;
    humidity.style.color=color;
    windspeed.style.color=color;
    description.style.color=color;
    favouritesList.style.color=color;
    favouritesection.style.color=color;

}
function displayweather(weather) {
    weatherCard.style.display="block";
    weatherIcon.src= `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

    cityname.textContent=weather.city;
    temperature.textContent="🌡️ Temperature:"+weather.temp+"°C";
    feelslike.textContent="🥵 Feels Like:"+weather.feelslike+"°C";
    humidity.textContent="💦 Humidity:"+weather.humidity+"%";
    windspeed.textContent="🍃 Wind speed:"+weather.windspeed+" m/s";
    description.textContent="🌍 Description:"+weather.description;
    
    updateClr();
}
async function searchweather(city) {
    city=city.trim();
    if(!city)return;

    loading.style.display="block";
    weatherCard.style.display="none"
    errorMsg.style.display="none";

    const weather=await getWeather(city);
    loading.style.display="none";
    if(weather){
       // weatherCard.style.display="block";
        displayweather(weather);
        //cityInput.value="";
    }
}
 function addFavourite(city) {
    let favs=JSON.parse(localStorage.getItem("favs")) || [];
    if(favs.some(fav=>fav.toLowerCase()===city.toLowerCase())){
        alert("city already exists");
        return;
    }
    // if(favs.length >= 3){
    //     alert("only 3 cities are allowed");
    //     return;
    // }
    favs.push(city);

    localStorage.setItem("favs",JSON.stringify(favs));
    alert("city added");
     loadfavs();
}
//localStorage.clear();

function loadfavs(){
    const favs=JSON.parse(localStorage.getItem("favs")) || [];
    favouritesList.innerHTML="";
    favs.forEach((city,index)=> {
        favouritesList.innerHTML +=
        `<div class="fav">
        <span>${city}</span>
        <button onclick="removeFavourite(${index})">❌</button>
        </div>`
    });
    // favs.forEach((n)=>{
    //     favouritesList.innerHTML +=`<p>${n}</p>`}
    }
    function removeFavourite(index) {
    let favs = JSON.parse(localStorage.getItem("favs")) || [];
    favs.splice(index, 1);
    localStorage.setItem("favs", JSON.stringify(favs));
    loadfavs();
}
window.removeFavourite = removeFavourite;

let timing;
function debounce(){
    clearTimeout(timing);
    timing=setTimeout(()=>{
        const city=cityInput.value.trim();
        if(city){
            searchweather(city)
        }
    },500);
}
// cityInput.addEventListener("input",debounce);

Btn1.addEventListener("click",themechange)
function themechange(){
    darkmode = !darkmode;
    if(darkmode){
        document.body.style.backgroundImage="url('night.jpg')";
        Btn1.textContent="☀️";

        heading1.style.color="white";
        heading2.style.color="white";
        favouritesList.style.color="white";
        
    }
    else{
        document.body.style.backgroundImage="url('light.jpg')";
        Btn1.textContent="🌙";

        heading1.style.color="black";
        heading2.style.color="black";
         favouritesList.style.color="black";
        
    }
    updateClr();
}
document.addEventListener(`DOMContentLoaded`,function(){
     loadfavs();
    Btn2.addEventListener("click",()=>{
        const city=cityInput.value.trim();
        if(city){
            searchweather(city)
        }
       
    })
    Btn3.addEventListener("click",()=>{
       // const city=cityInput.value.trim();

        if(cityname.textContent===""){
            alert("search a city")
            return;
        }
        addFavourite(cityname.textContent);
        // loadfavs();
    });
    // favouritesList.addEventListener("click",()=>{
    //     if(favouritesection.style.display==="none" ||  favouritesection.style.display==="block"){
           
    //         loadfavs();
    //     }else{
    //         favouritesection.style.display="none"
    //     }
    // });
})