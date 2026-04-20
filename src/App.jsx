import './App.css'
import { Search } from './components/search/Search'
import { CurrentWeather } from './components/current-weather/CurrentWeather'
import { HourlySection } from './components/hourly-forcast/HourlySection'
import { DailyForecast } from './components/daily-forecast/DailyForcast'
import { getWeather, getForecast } from './api'
import { useState } from 'react'
import { motion } from 'framer-motion'


function App() {

  const [currentWeather, setCurrentWeather] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState(null);
  const [dailyForecast, setDailyForecast] = useState(null);

  const handleOnSearchChange = (searchData) => {

    const [lat, lon] = searchData.value.split(" ");

    getWeather(lat, lon).then((data) => {
      setCurrentWeather(data);
      console.log(data);
    });

    getForecast(lat, lon).then((data) => {
      setHourlyForecast(data.list.slice(0, 8));

      const daily = [];
      const map = {};
      data.list.forEach(item => {
        const date = item.dt_txt.split(" ")[0];
        if (!map[date]) {
          map[date] = true;
          daily.push(item);
        }
      });
      setDailyForecast(daily.slice(0, 5));
    });
  }




  return (
    <div className='app'>
      <Search onSearchChange={handleOnSearchChange} />
      {currentWeather && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <CurrentWeather data={currentWeather} />
        </motion.div>
      )}

      {hourlyForecast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <HourlySection data={hourlyForecast} />
        </motion.div>
      )}

      {dailyForecast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <DailyForecast data={dailyForecast} />
        </motion.div>
      )}
    </div>
  )
}

export default App