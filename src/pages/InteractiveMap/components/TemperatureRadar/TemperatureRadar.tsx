import { TileLayer } from "react-leaflet";

const TemperatureRadar = () => {
    const API_KEY = import.meta.env.VITE_API_KEY;

    return (
        <TileLayer
            attribution='© OpenWeatherMap'
            url={`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
            opacity={0.6}
        />
    )
}

export default TemperatureRadar;