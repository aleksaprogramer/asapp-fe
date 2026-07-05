import { createContext, useContext, useState, type ReactNode } from "react";
import type { InteractiveMapContextType } from "../types/InteractiveMapContextType";

const InteractiveMapContext = createContext<InteractiveMapContextType | null>(null);

export function InteractiveMapProvider({ children }: { children: ReactNode }) {
    const [temperatureRadar, setTemperatureRadar] = useState<boolean>(false);

    const toggleTemperatureRadar = () => setTemperatureRadar((prevState) => !prevState);

    const value = {
        temperatureRadar,
        toggleTemperatureRadar
    };

    return <InteractiveMapContext.Provider value={value}>{children}</InteractiveMapContext.Provider>
};

export function useInteractiveMapContext() {
    const context = useContext(InteractiveMapContext);

    if (!context) {
        throw new Error(`useInteractiveMapContext must be used inside InteractiveMapProvider.`);
    }

    return context;
}