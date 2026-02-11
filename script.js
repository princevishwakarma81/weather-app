 async function check(){
    let a= document.getElementById('cityName').value ;
    //    console.log(a);
       const key='c331243f757dd4cb2a2e8b9a5177a2ed';
       const url=`https://api.openweathermap.org/data/2.5/weather?q=${a}&appid=${key}&units=metric`

       let res=await fetch(url);
       let data=await res.json();
       console.log(data);

       document.querySelector('.box h1').innerHTML= data.name;;
       document.querySelector('.box h2').innerHTML="Temp: "+data.main.temp+"°C";
       document.getElementById("humi").innerHTML="Humidity: "+data.main.humidity+" %"
       document.getElementById('pressure').innerHTML='Pressure: ' +data.main.pressure+"atm";
       document.getElementById('speed').innerHTML='Wind Speed: '+data .wind.speed+"Km/h";

    
}