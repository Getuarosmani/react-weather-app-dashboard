
// ================= geoapi =================



export const geoApiOptions = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': `${import.meta.env.VITE_RAPIDAPI_KEY}`,
		'x-rapidapi-host': 'wft-geo-db.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

export const URL = 'https://wft-geo-db.p.rapidapi.com/v1/geo';


// ================= openweather =================

const OPENWEATHER_API_KEY = `${import.meta.env.VITE_OPENWEATHER_KEY}`;

const WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";


export const getWeather = async( lat, lon) =>{
	const response = await fetch(`${WEATHER_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`);
	return response.json();
}
export const getForecast = async( lat, lon) =>{
	const response = await fetch(`${WEATHER_BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`);
	return response.json();
}

