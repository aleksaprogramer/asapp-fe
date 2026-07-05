import { RadarButton } from "./TemperatureRadarButton.styles";
import { useInteractiveMapContext } from "../../context/InteractiveMapContext";

const TemperatureRadarButton = () => {
    const { toggleTemperatureRadar } = useInteractiveMapContext();

    return (
        <RadarButton
            onClick={toggleTemperatureRadar}>Temperature Radar</RadarButton>
    )
}

export default TemperatureRadarButton;