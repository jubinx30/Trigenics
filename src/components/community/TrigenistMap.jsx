import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const TILE_LAYERS = {
  map: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
}

function createPinIcon(isSelected) {
  return L.divIcon({
    className: 'trigenics-map-pin',
    html: `<div style="
      width: ${isSelected ? '34px' : '28px'};
      height: ${isSelected ? '34px' : '28px'};
      border-radius: 9999px;
      background: ${isSelected ? '#173F70' : '#258BC9'};
      border: 3px solid #FFFFFF;
      box-shadow: 0 4px 12px rgba(23, 63, 112, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
      font-weight: 800;
      font-size: 11px;
      cursor: pointer;
    ">T</div>`,
    iconSize: isSelected ? [34, 34] : [28, 28],
    iconAnchor: isSelected ? [17, 17] : [14, 14],
  })
}

/**
 * Interactive Leaflet map component supporting Map and Satellite tile views.
 */
export function TrigenistMap({
  practitioners,
  selectedId,
  mapMode = 'map',
  onSelectPractitioner,
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const tileLayerRef = useRef(null)
  const markersLayerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined

    const map = L.map(containerRef.current, {
      center: [28, -15],
      zoom: 2,
      minZoom: 2,
      zoomControl: true,
    })

    const initialLayer = L.tileLayer(TILE_LAYERS.map.url, {
      attribution: TILE_LAYERS.map.attribution,
    }).addTo(map)

    const markersGroup = L.layerGroup().addTo(map)

    mapRef.current = map
    tileLayerRef.current = initialLayer
    markersLayerRef.current = markersGroup

    return () => {
      map.remove()
      mapRef.current = null
      tileLayerRef.current = null
      markersLayerRef.current = null
    }
  }, [])

  // Switch between Map and Satellite layers
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current)
    }

    const layerConfig = TILE_LAYERS[mapMode] || TILE_LAYERS.map
    tileLayerRef.current = L.tileLayer(layerConfig.url, {
      attribution: layerConfig.attribution,
    }).addTo(map)
  }, [mapMode])

  // Update markers when practitioners or selection changes
  useEffect(() => {
    const map = mapRef.current
    const group = markersLayerRef.current
    if (!map || !group) return

    group.clearLayers()

    practitioners.forEach((prac) => {
      const isSelected = prac.id === selectedId
      const marker = L.marker(prac.coordinates, {
        icon: createPinIcon(isSelected),
      })

      marker.on('click', () => {
        onSelectPractitioner?.(prac)
        map.panTo(prac.coordinates, { animate: true })
      })

      marker.addTo(group)
    })
  }, [practitioners, selectedId, onSelectPractitioner])

  return (
    <div
      ref={containerRef}
      className="h-72 w-full z-10 sm:h-88"
      aria-label="Worldwide Trigenist Locator Map"
    />
  )
}
