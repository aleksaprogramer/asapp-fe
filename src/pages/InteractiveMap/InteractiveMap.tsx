import LeafletMap from "./components/LeafletMap/LeafletMap";
import { ContentHolder } from "../../components/shared/ContentHolder";
import { InteractiveMapProvider } from "./context/InteractiveMapContext";
import TemperatureRadarButton from "./components/TemperatureRadarButton/TemperatureRadarButton";

const InteractiveMap = () => {
    return (
        <InteractiveMapProvider>
            <ContentHolder>
                <TemperatureRadarButton />
                <LeafletMap />
            </ContentHolder>
        </InteractiveMapProvider>
    )
}

export default InteractiveMap;