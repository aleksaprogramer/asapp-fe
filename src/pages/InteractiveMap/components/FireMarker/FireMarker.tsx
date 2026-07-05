import { Marker, Popup } from "react-leaflet";
import type { FireBackend } from "../../types/FireBackend";
import { FireMarkerIcon } from "./FireMarkerIcon";

interface Props {
    fire: FireBackend
}

const FireMarker = ({ fire }: Props) => {
    return (
        <Marker key={fire.id} position={[fire.lat, fire.lon]} icon={FireMarkerIcon}>
            <Popup>{ fire.description }</Popup>
        </Marker>
    );
}

export default FireMarker;