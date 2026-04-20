import React from 'react'
import './HourlySection.css'
import { HourlyForcast } from './HourlyForcast'

export const HourlySection = ({ data }) => {
    return (
        <section className='hourly-section'>
            {data.map((item, index) => {
                return <HourlyForcast key={index} data={item} />
            })}

        </section>
    )
}
