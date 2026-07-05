import { TileLayer } from "react-leaflet";

const TemperatureRadar = () => {
    const API_KEY = `b515fb5a42fe925966c11d648c912e48`;

    return (
        <TileLayer
            attribution='© OpenWeatherMap'
            url={`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`}
            opacity={0.6}
        />
    )
}

export default TemperatureRadar;