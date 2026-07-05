import L from 'leaflet';
import FireIcon from '../../../../assets/fire-alert-static.svg';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

export const FireMarkerIcon = L.icon({
    iconUrl: FireIcon,
    iconRetinaUrl: FireIcon,
    popupAnchor: [0, 0],
    shadowUrl: markerShadow,
    shadowSize: [60, 60],
    shadowAnchor: [15, 45],
    iconSize: new L.Point(60, 75),
    className: 'custom-fire-marker-icon'
})
