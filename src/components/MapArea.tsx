import { MapContainer, TileLayer, Rectangle } from 'react-leaflet';
import { mockRegions } from '../utils/regions';
import type { Region } from '../utils/regions';
import type { BaseLayerType } from './LayerControls';
import type { Map as LeafletMap } from 'leaflet';

interface MapAreaProps {
    selectedRegion: Region | null;
    onRegionSelect: (region: Region) => void;
    baseLayer: BaseLayerType;
    trafficEnabled: boolean;
    onMapReady?: (map: LeafletMap) => void;
}

export default function MapArea({ selectedRegion, onRegionSelect, baseLayer, trafficEnabled, onMapReady }: MapAreaProps) {
    return (
        <div className="flex-1 h-full w-full bg-dark-800 relative z-0">
            <MapContainer
                center={[37.7749, -122.4194]}
                zoom={13}
                minZoom={3}
                maxBounds={[[-90, -180], [90, 180]]}
                maxBoundsViscosity={1.0}
                style={{ height: '100%', width: '100%', background: '#0f172a' }}
                zoomControl={false}
                ref={onMapReady}
            >
                {baseLayer === 'dark' && (
                    <TileLayer
                        key="dark"
                        attribution='&copy; <a href="https://carto.com/">Carto</a>'
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        zIndex={0}
                        maxZoom={22}
                        maxNativeZoom={19}
                        noWrap={true}
                        bounds={[[-90, -180], [90, 180]]}
                    />
                )}
                {baseLayer === 'satellite' && (
                    <>
                        <TileLayer
                            key="satellite-base"
                            attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
                            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                            zIndex={0}
                            maxZoom={22}
                            maxNativeZoom={19}
                            noWrap={true}
                            bounds={[[-90, -180], [90, 180]]}
                        />
                        <TileLayer
                            key="satellite-labels"
                            url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                            zIndex={5}
                            maxZoom={22}
                            maxNativeZoom={19}
                            noWrap={true}
                            bounds={[[-90, -180], [90, 180]]}
                        />
                    </>
                )}
                {baseLayer === 'street' && (
                    <TileLayer
                        key="street"
                        attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        zIndex={0}
                        maxZoom={22}
                        maxNativeZoom={19}
                        noWrap={true}
                        bounds={[[-90, -180], [90, 180]]}
                    />
                )}

                {trafficEnabled && (
                    <TileLayer
                        key="traffic"
                        attribution='&copy; <a href="https://tomtom.com">TomTom</a>'
                        url={`https://api.tomtom.com/traffic/map/4/tile/flow/relative/{z}/{x}/{y}.png?key=${import.meta.env.VITE_TOMTOM_API_KEY || ''}`}
                        opacity={1.0}
                        maxZoom={22}
                        zIndex={10}
                        crossOrigin={true}
                        noWrap={true}
                        bounds={[[-90, -180], [90, 180]]}
                    />
                )}
                {mockRegions.map(region => (
                    <Rectangle
                        key={region.id}
                        bounds={region.bounds as any}
                        pathOptions={{
                            color: selectedRegion?.id === region.id ? '#10b981' : '#3b82f6',
                            weight: selectedRegion?.id === region.id ? 3 : 1,
                            fillOpacity: selectedRegion?.id === region.id ? 0.35 : 0.1
                        }}
                        eventHandlers={{
                            click: () => onRegionSelect(region)
                        }}
                    />
                ))}
            </MapContainer>
        </div>
    );
}
