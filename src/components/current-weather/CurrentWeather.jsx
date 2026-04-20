import { useState, useEffect } from 'react'
import './current-weather.css'
import { Wind, Droplets, Activity } from "lucide-react";

export const CurrentWeather = ({ data }) => {

    const[dayTime, setDayTime] = useState('');

    useEffect(() => {
    const updateTime = () => {
        const now = new Date();
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const day = days[now.getDay()];
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;

        setDayTime(`${day}, ${hours}:${minutes} ${ampm}`);
    }

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
}, []);


    return (
        <section className='current-weather'>
            <div className="card-left">
                <div className="left-part">
                    <p className="city">{data.name}</p>
                    <p className="temperature">{Math.round(data.main.temp)}°C</p>
                    <p className="highest-lowest">↑ {Math.round(data.main.temp_max)}°C | ↓ {Math.round(data.main.temp_min)}°C</p>
                    <p className="feals-like">Feels like: {Math.round(data.main.feels_like)}°C</p>
                    <p className="day-time">{dayTime}</p>
                </div>
                <div className="right-part">
                    <img src={`/icons/${data.weather[0].icon}.png`} alt="weather icon" />
                    <p>{data.weather[0].description}</p>
                </div>
            </div>
            <div className="card-right">
                <div className="wind-line">
                    <span>
                        <Wind size={24} />
                        <p> Wind</p>
                    </span>
                    <div className="wind-data">
                        <p>{Math.round(data.wind.speed * 3.6)} km/h</p>
                        <p></p>
                    </div>
                </div>
                <div className="humidity-line">
                    <span>
                        <Droplets size={24} color="#00bfff" />
                        <p>Humidity</p>
                    </span>
                    <div className="humidity-data">
                        <p>{data.main.humidity}%</p>
                        <p></p>
                    </div>
                </div>
                <div className="uv-line">
                    <span>
                        <Activity size={24} color="#c83e3e" />
                        <p>Prassure</p>
                    </span>
                    <div className="uv-data">
                        <p>{data.main.pressure} hPa</p>
                        <p></p>
                    </div>
                </div>
            </div>
        </section >
    )
}
