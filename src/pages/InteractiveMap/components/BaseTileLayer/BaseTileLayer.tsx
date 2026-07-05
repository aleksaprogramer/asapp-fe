import { TileLayer } from "react-leaflet";

const BaseTileLayer = () => {
    return (
        <TileLayer
            attribution={`&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors`}
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
    );
}

export default BaseTileLayer;