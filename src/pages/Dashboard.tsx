import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MapArea from '../components/MapArea';
import Timeline from '../components/Timeline';
import type { Region } from '../utils/regions';
import type { BaseLayerType } from '../components/LayerControls';
import type { Map as LeafletMap } from 'leaflet';

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export default function Dashboard() {
    const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
    const [activeYear, setActiveYear] = useState<number>(YEARS[YEARS.length - 1]);
    const [baseLayer, setBaseLayer] = useState<BaseLayerType>('dark');
    const [trafficEnabled, setTrafficEnabled] = useState(false);
    const [mapInstance, setMapInstance] = useState<LeafletMap | null>(null);

    const handleRegionFlyTo = (coords: [number, number], zoom: number) => {
        if (mapInstance) {
            mapInstance.flyTo(coords, zoom, { duration: 1.5 });
        }
    };

    return (
        <div className="flex flex-col h-screen w-full bg-dark-900 text-slate-200 font-sans selection:bg-brand-accent selection:text-dark-900">
            <Header
                baseLayer={baseLayer}
                setBaseLayer={setBaseLayer}
                trafficEnabled={trafficEnabled}
                setTrafficEnabled={setTrafficEnabled}
                onRegionFlyTo={handleRegionFlyTo}
            />
            <div className="flex flex-1 overflow-hidden relative">
                <MapArea
                    selectedRegion={selectedRegion}
                    onRegionSelect={setSelectedRegion}
                    baseLayer={baseLayer}
                    trafficEnabled={trafficEnabled}
                    onMapReady={setMapInstance}
                />
                <Sidebar
                    selectedRegion={selectedRegion}
                    activeYear={activeYear}
                    className="absolute top-4 right-4 z-[1000] w-80 lg:w-96 bottom-4 pointer-events-auto shadow-2xl"
                />
                <Timeline
                    years={YEARS}
                    activeYear={activeYear}
                    onChange={setActiveYear}
                />
            </div>
        </div>
    );
}
