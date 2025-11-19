import React from 'react'
import { useState } from "react";
import axios from "axios"


function App() {

  const [city,setCity] = useState("")
  const [weather,setWeather] = useState(null)

  const API_KEY = "86235d1ecb0c281d73e8fe0eb4e581e1"

  const fetchWeather = async ()=>{
    if(!city) return alert ("please enter city")

      try{

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        const res = await axios.get(url)
        setWeather(res.data)

      }catch(err){

        if(err.response && err.response.status === 400){
          alert( "city not found")
        }else{
          alert("something went wrong")
        }
        setWeather(null)
      }
  }


  return (

    <div>

      <h1>Weather App</h1>
      <input value={city} onChange={(e)=>setCity(e.target.value)} placeholder='enter city'/>

      <button onClick={fetchWeather}>Search</button>

      {weather&&(
        <div>

        <h2>{weather.name}</h2>
        <p>Temperature: {weather.main.temp}°C</p>
        <p>Humidity:{weather.wind.humidity}%</p>
        <p>Wind:{weather.wind.speed}m/s</p>
        <p>Condition:{weather.weather[0].description}</p>

        </div>
      )}

    </div>
  )
}

export default App