import React, { useMemo, useState } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps'
import { scaleLinear } from 'd3-scale'
import indonesiaGeoJson from './id-geo.json' // Download a GeoJSON for Indonesia
import { useAnalyticsState } from '../hooks/useAnalyticsState'
import SortableHeader from '@/components/SortableHeader'
import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from '@setia/ui'

// const data = [
//   { region: 'Jakarta Raya', value: 1150241 },
//   { region: 'Jawa Barat', value: 800000 },
//   { region: 'Jawa Timur', value: 600000 },
//   { region: 'Sumatera Utara', value: 500000 },
//   { region: 'Sumatera Barat', value: 400000 },
//   { region: 'Sumatera Selatan', value: 300000 },
//   { region: 'Sumatera Tengah', value: 200000 },
//   { region: 'Sumatera Tenggara', value: 100000 },
//   { region: 'Bali', value: 50000 },
//   { region: 'Nusa Tenggara Barat', value: 40000 },
// ]

export const AnalyticsAudienceLocations = () => {
  const [selected, setSelected] = useState<null | {
    name: string
    value: number
  }>(null)
  const [popupPos, setPopupPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  })

  const { storeViews } = useAnalyticsState()

  // TODO: update this to use the correct region names
  const convertMixpanelRegionToGeoRegion = (region: string) => {
    if (region === 'Jakarta') return 'Jakarta Raya'
    if (region === 'Jawa Barat') return 'Jawa Barat'
    if (region === 'Jawa Timur') return 'Jawa Timur'
    if (region === 'North Sumatra') return 'Sumatera Utara'
    if (region === 'South Sumatra') return 'Sumatera Selatan'
    if (region === 'West Sumatra') return 'Sumatera Barat'
    if (region === 'East Sumatra') return 'Sumatera Tenggara'
    if (region === 'Central Java') return 'Jawa Tengah'
    if (region === 'East Java') return 'Jawa Timur'
    if (region === 'West Java') return 'Jawa Barat'
    if (region === 'Bali') return 'Bali'
    if (region === 'Nusa Tenggara Barat') return 'Nusa Tenggara Barat'
    if (region === 'Nusa Tenggara Timur') return 'Nusa Tenggara Timur'
    if (region === 'Maluku') return 'Maluku'
    if (region === 'Maluku Utara') return 'Maluku Utara'
    if (region === 'Papua') return 'Papua'
    if (region === 'Papua Barat') return 'Papua Barat'
    return region
  }

  const data = useMemo(() => {
    if (!storeViews) return []

    // Group store views by region and count them
    const regionCounts = storeViews.reduce((acc, view) => {
      if (!view.region) return acc
      const region = convertMixpanelRegionToGeoRegion(view.region)
      acc[region] = (acc[region] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Convert to array format
    return Object.entries(regionCounts).map(([region, value]) => ({
      region: region,
      value,
    }))
  }, [storeViews])

  const minValue = Math.min(...data.map((d) => d.value))
  const maxValue = Math.max(...data.map((d) => d.value))
  const colorScale = scaleLinear<string>()
    .domain([minValue, maxValue])
    .range(['#ddf5e2', '#135d39']) // light green to dark green

  // Helper to normalize region names
  const normalize = (str: string) =>
    str.toLowerCase().replace(/\s+/g, '').trim()

  // Create a normalized lookup for region values
  const regionValue = Object.fromEntries(
    data.map((d) => [normalize(d.region), d.value])
  )

  const columns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        accessorKey: 'region',
        header: ({ column }) => (
          <SortableHeader column={column} label="Region" />
        ),
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base">
            {getValue<string>()}
          </span>
        ),
        enableSorting: true,
      },
      {
        accessorKey: 'value',
        header: ({ column }) => <SortableHeader column={column} label="Fans" />,
        cell: ({ getValue }) => (
          <span className="font-semibold text-black text-base text-left block">
            {getValue<number>()?.toLocaleString() ?? '-'}
          </span>
        ),
        enableSorting: true,
        sortingFn: (rowA, rowB) => {
          const a = rowA.original.value ?? 0
          const b = rowB.original.value ?? 0
          return a < b ? -1 : a > b ? 1 : 0
        },
      },
    ],
    []
  )

  return (
    <div
      className="rounded-3xl bg-gray-100 p-6 flex flex-row"
      style={{ position: 'relative' }}
      onClick={() => setSelected(null)}
    >
      <div className="flex flex-col gap-4 w-full">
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
          <LegendDot color="#135d39" label="High" />
          <LegendDot color="#ddf5e2" label="Low" />
        </div>
      </div>
      <div className="flex flex-col gap-4 w-full">
        <DataTable
          data={data}
          columns={columns}
          tableRowClassName="bg-white last:rounded-b-3xl"
          paginationClassName="bg-white border-t border-t-gray-200"
        />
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
