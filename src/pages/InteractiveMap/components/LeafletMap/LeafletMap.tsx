import { MapHolder } from "./LeafletMap.styles";
import { MapContainer } from "react-leaflet";
import TemperatureRadar from "../TemperatureRadar/TemperatureRadar";
import { useInteractiveMapContext } from "../../context/InteractiveMapContext";
import { useQuery } from "@tanstack/react-query";
import { fetchData } from "../../../../utils/fetchData";
import type { FireBackend } from "../../types/FireBackend";
import LoadingMessage from "../../../../components/shared/LoadingMessage";
import ErrorMessage from "../../../../components/shared/ErrorMessage";
import FireMarker from "../FireMarker/FireMarker";
import BaseTileLayer from "../BaseTileLayer/BaseTileLayer";
import PrecipitationRadar from "../PrecipitationRadar/PrecipitationRadar";

const LeafletMap = () => {
    const { temperatureRadar } = useInteractiveMapContext();
    const { data: fires, isLoading, error } = useQuery({
        queryKey: [`fires`],
        queryFn: () => fetchData<FireBackend[]>(`http://localhost:3000/fires`)
    });

    if (isLoading) return <LoadingMessage />
    if (error) return <ErrorMessage error={error.message} />
    if (!fires) return <ErrorMessage error={`Fires not found.`} />

    const startPosition: [number, number] = [fires[0].lat, fires[0].lon];

    return (
        <MapHolder>
            <MapContainer
                center={startPosition}
                zoom={8}
                minZoom={4.5}
                style={{ height: 'calc(100vh - 45.6px)', width: '100%', filter: 'brightness(0.8)' }}
            >
                <BaseTileLayer />
                { temperatureRadar && <TemperatureRadar /> }
                { temperatureRadar && <PrecipitationRadar /> }

                { fires && fires.map((fire) => (
                    <FireMarker key={fire.id} fire={fire} />
                )) }
            </MapContainer>
        </MapHolder>
    )
}

export default LeafletMap;