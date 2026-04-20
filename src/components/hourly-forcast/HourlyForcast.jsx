import React from 'react'
import './HourlyForcast.css'

export const HourlyForcast = ( { data } ) => {

const [hours, minute] = data.dt_txt.split(" ")[1].split(":");
let hour = parseInt(hours.split(":")[0]);
const ampm = hour >= 12 ? "PM" : "AM";
hour = hour % 12;
hour = hour ? hour : 12;

  return (
    <div className='hourly-forcast'>
        <p className="time">{hour}:{minute} {ampm}</p>
        <img src={`/public/icons/${data.weather[0].icon}.png`} alt="" />
        <p className="temp">{Math.round(data.main.temp)}°</p>
    </div>
  )
}
