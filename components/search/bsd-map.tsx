"use client"

import { RiMapPin2Fill } from "@remixicon/react"
import L from "leaflet"
import { useEffect } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { Circle, MapContainer, Marker, TileLayer, Tooltip, useMap, ZoomControl } from "react-leaflet"

type MapLocation = {
    name: string
    coordinates: [number, number]
}

type BsdMapProps = {
    locations: MapLocation[]
    selectedLocationName?: string
    showCoverage: boolean
    onSelectLocation: (locationName: string) => void
}

function createLocationIcon(isActive: boolean) {
    const size = isActive ? 36 : 28

    return L.divIcon({
        html: renderToStaticMarkup(
            <div className="flex items-center justify-center text-primary">
                <RiMapPin2Fill size={size} />
            </div>,
        ),
        className: "!border-0 !bg-transparent",
        iconSize: [size, size],
        iconAnchor: [size / 2, size],
        tooltipAnchor: [0, -size / 2],
    })
}

function MapViewportController({ selectedLocation }: { selectedLocation?: MapLocation }) {
    const map = useMap()

    useEffect(() => {
        if (selectedLocation) {
            map.flyTo(selectedLocation.coordinates, 14, { duration: 0.8 })
        }
    }, [map, selectedLocation])

    return null
}

export function BsdMap({ locations, selectedLocationName, showCoverage, onSelectLocation }: BsdMapProps) {
    const bsdCenter: [number, number] = [-6.3004, 106.6528]
    const selectedLocation = locations.find((location) => location.name === selectedLocationName)

    return (
        <MapContainer center={bsdCenter} zoom={12} className="h-full w-full" scrollWheelZoom zoomControl={false}>
            <ZoomControl position="bottomright" />
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapViewportController selectedLocation={selectedLocation} />

            {showCoverage && (
                <>
                    <Circle
                        center={bsdCenter}
                        radius={6500}
                        pathOptions={{
                            color: "var(--primary)",
                            fillColor: "var(--primary)",
                            fillOpacity: 0.12,
                            weight: 2,
                        }}
                    />

                    {locations.map((location) => {
                        const isActive = selectedLocationName === location.name
                        return (
                            <Marker
                                key={location.name}
                                position={location.coordinates}
                                icon={createLocationIcon(isActive)}
                                eventHandlers={{ click: () => onSelectLocation(location.name) }}
                            >
                                <Tooltip>{location.name}</Tooltip>
                            </Marker>
                        )
                    })}
                </>
            )}
        </MapContainer>
    )
}
