import React from 'react'
import { useState } from "react";
import axios from "axios"


function App() {

  const [city,setCity] = useState("")
  const [weather,setWeather] = useState(null)

  const API_KEY = "86235d1ecb0c281d73e8fe0eb4e581e1"

  const fetchWeather = async ()=>{
    if(!city) return alert("please enter city")

      try{

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        const res = await axios.get(url)
        setWeather(res.data)
        alert("Weather data fetched")

      }catch(err){

        if(err.response && err.response.status === 400){
          alert("City not found")
        }else{
          alert("Something went wrong")
        }
        setWeather(null)
      }
  }


  return (

    <div className='bg-gradient-to-br from-blue-500 to-indigo-700 min-h-screen flex items-center justify-center'>
     
    <div className='bg-white/30 backdrop-blur-md shadow-lg rounded-xl p-6 w-full max-w-md text-black '>

      <h1 className='text-3xl font-bold text-center mb-6'>Weather App</h1>

      <div className="flex gap-2 mb-4">
      <input value={city} onChange={(e)=>setCity(e.target.value)} placeholder='Enter city' className="flex-1 px-3 py-1 rounded-lg  focus:outline-grey"/>

      <button  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white" onClick={fetchWeather}>Search</button>
      </div>

      {weather&&(
       <div className="mt-4 bg-white/30 p-4 rounded-lg">

        <h2 className="text-2xl font-bold">{weather.name}</h2>
        <p className="text-lg mt-2">Temperature: {weather.main.temp}°C</p>
        <p className="text-lg">Humidity: {weather.main.humidity}%</p>
        <p className="text-lg">Wind: {weather.wind.speed} m/s</p>
        <p className="text-lg capitalize">Condition: {weather.weather[0].description}</p>

        </div>
      )}

     <ToastContainer
        position="top-center"   
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />


    </div>
    </div>
  )
}

export default App