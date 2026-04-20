import React from 'react'
import './DailyForecast.css'
import { Acordion } from './Acordion';
import { Accordion } from 'react-accessible-accordion';



export const DailyForecast = ( { data }) => {
    return (
        <Accordion allowZeroExpanded>
            <section className='acordion-section'>
                {data.map((item, index) => {
                    return <Acordion key={index} data={item} />
                })}
            </section>
        </Accordion>
    )
}


