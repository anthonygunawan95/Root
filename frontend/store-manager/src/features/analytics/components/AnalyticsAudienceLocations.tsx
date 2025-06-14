import React, { useState } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps'
import { scaleLinear } from 'd3-scale'
import indonesiaGeoJson from './id-geo.json' // Download a GeoJSON for Indonesia

const data = [
  { region: 'Jakarta Raya', value: 1150241 },
  { region: 'Jawa Barat', value: 800000 },
  { region: 'Jawa Timur', value: 600000 },
  { region: 'Sumatera Utara', value: 500000 },
  { region: 'Sumatera Barat', value: 400000 },
  { region: 'Sumatera Selatan', value: 300000 },
  { region: 'Sumatera Tengah', value: 200000 },
  { region: 'Sumatera Tenggara', value: 100000 },
  { region: 'Bali', value: 50000 },
  { region: 'Nusa Tenggara Barat', value: 40000 },
]

const minValue = Math.min(...data.map((d) => d.value))
const maxValue = Math.max(...data.map((d) => d.value))
const colorScale = scaleLinear<string>()
  .domain([minValue, maxValue])
  .range(['#ddf5e2', '#135d39']) // light green to dark green

export const AnalyticsAudienceLocations = () => {
  const [selected, setSelected] = useState<null | {
    name: string
    value: number
  }>(null)
  const [popupPos, setPopupPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  })

  // Helper to normalize region names
  const normalize = (str: string) =>
    str.toLowerCase().replace(/\s+/g, '').trim()

  // Create a normalized lookup for region values
  const regionValue = Object.fromEntries(
    data.map((d) => [normalize(d.region), d.value])
  )

  return (
    <div
      className="rounded-3xl bg-gray-100 p-6"
      style={{ position: 'relative' }}
      onClick={() => setSelected(null)}
    >
      <h2 className="text-xl font-bold mb-4">Audience Locations</h2>
      <div style={{ position: 'relative' }}>
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            center: [120, -2],
            scale: 680,
          }}
          width={600}
          height={300}
          style={{ width: '100%', height: 'auto', background: 'transparent' }}
        >
          <Geographies geography={indonesiaGeoJson}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const regionName = geo.properties.state
                const normalizedRegion = normalize(regionName)
                const value = regionValue[normalizedRegion]
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={value ? colorScale(value) : 'transparent'}
                    stroke="#fff"
                    strokeWidth={1}
                    style={{
                      default: { cursor: value ? 'pointer' : 'default' },
                      hover: { cursor: value ? 'pointer' : 'default' },
                      pressed: { cursor: value ? 'pointer' : 'default' },
                    }}
                    onClick={(event) => {
                      event.stopPropagation() // Prevent parent from closing popup
                      if (!value) {
                        setSelected(null)
                        return
                      }
                      const e = event as React.MouseEvent<
                        SVGPathElement,
                        MouseEvent
                      >
                      const rect =
                        e.currentTarget.ownerSVGElement?.getBoundingClientRect()
                      if (rect) {
                        setSelected({ name: regionName, value })
                        setPopupPos({
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                        })
                      }
                    }}
                  />
                )
              })
            }
          </Geographies>
        </ComposableMap>
        {selected && (
          <div
            style={{
              position: 'absolute',
              left: popupPos.x,
              top: popupPos.y,
              background: '#135d39',
              color: '#fff',
              borderRadius: 8,
              pointerEvents: 'none',
              transform: 'translate(-50%, -120%)',
              whiteSpace: 'nowrap',
              zIndex: 10,
              fontWeight: 'bold',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
            className="text-xs py-2 px-4"
          >
            {selected.name}: {selected.value.toLocaleString()} fans
          </div>
        )}
      </div>
      <div className="flex gap-8 mt-4 justify-center">
        <LegendDot color="#1A7F4F" label="Jakarta" />
        <LegendDot color={colorScale(800000)} label="Jawa Barat" />
        <LegendDot color={colorScale(600000)} label="Jawa Timur" />
      </div>
    </div>
  )
}

type LegendDotProps = { color: string; label: string }
function LegendDot({ color, label }: LegendDotProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="inline-block w-3 h-3 rounded-full"
        style={{ background: color }}
      />
      <span className="text-zinc-800 text-sm">{label}</span>
    </div>
  )
}
