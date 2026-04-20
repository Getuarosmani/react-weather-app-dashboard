import React from 'react'
import { Accordion, AccordionItem, AccordionItemHeading, AccordionItemButton, AccordionItemPanel } from 'react-accessible-accordion';
import './Acordion.css'

export const Acordion = ( { data } ) => {

    const date = new Date(data.dt * 1000);
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const day = days[date.getDay()];

    const iconCode = data.weather[0].icon.replace('n', 'd');

  return (
        <AccordionItem className='acordion'>
                            <AccordionItemHeading>
                                <AccordionItemButton className='acordion-head'>
                                    <div className="icon-day">
                                        <img src={`/public/icons/${iconCode}.png`} alt="" />
                                        <p>{day}</p>
                                    </div>
                                    <div className="weather-description">
                                        <p>{data.weather[0].description}</p>
                                        <p className="high-low-temp">{Math.round(data.main.temp_max)}° / {Math.round(data.main.temp_min)}°</p>
                                    </div>
                                </AccordionItemButton>
                            </AccordionItemHeading>
                            <AccordionItemPanel>
                                <div className='acordion-body'>
                                <div className="right-body">
                                    <div className="info-line">
                                        <p>Pressure:</p>
                                        <span>{data.main.pressure} hPa</span>
                                    </div>
                                    <div className="info-line">
                                        <p>Clouds:</p>
                                        <span>{data.clouds.all}%</span>
                                    </div><div className="info-line">
                                        <p>Sea level:</p>
                                        <span>{data.main.sea_level} m</span>
                                    </div>
                                </div>
                                <div className="left-body">
                                    <div className="info-line">
                                        <p>Humidity:</p>
                                        <span>{data.main.humidity}%</span>
                                    </div>
                                    <div className="info-line">
                                        <p>Wind speed:</p>
                                        <span>{data.wind.speed} km/h</span>
                                    </div><div className="info-line">
                                        <p>Feels like:</p>
                                        <span>{Math.round(data.main.feels_like)}°C</span>
                                    </div>
                                </div>
                                </div>
                            </AccordionItemPanel>
                        </AccordionItem>
        
  )
}
