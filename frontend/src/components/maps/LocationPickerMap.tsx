import { useEffect, useRef } from 'react'
import maplibregl from 'maplibre-gl'
import { DARK_TILE_STYLE, MAP_DEFAULT_CENTER } from '@/utils/constants'
import type { Coordinates } from '@/types'

export function LocationPickerMap({
  value,
  onChange,
  heightClass = 'h-[260px]',
}: {
  value: Coordinates
  onChange: (coords: Coordinates) => void
  heightClass?: string
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markerRef = useRef<maplibregl.Marker | null>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: DARK_TILE_STYLE,
      center: [value.lng || MAP_DEFAULT_CENTER[0], value.lat || MAP_DEFAULT_CENTER[1]],
      zoom: 13.2,
      attributionControl: { compact: true },
    })

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')

    const marker = new maplibregl.Marker({ color: '#34d399', draggable: true })
      .setLngLat([value.lng, value.lat])
      .addTo(map)

    marker.on('dragend', () => {
      const lngLat = marker.getLngLat()
      onChangeRef.current({ lat: Number(lngLat.lat.toFixed(6)), lng: Number(lngLat.lng.toFixed(6)) })
    })

    map.on('click', (e) => {
      marker.setLngLat(e.lngLat)
      onChangeRef.current({ lat: Number(e.lngLat.lat.toFixed(6)), lng: Number(e.lngLat.lng.toFixed(6)) })
    })

    mapRef.current = map
    markerRef.current = marker

    return () => {
      map.remove()
      mapRef.current = null
      markerRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (markerRef.current && mapRef.current) {
      markerRef.current.setLngLat([value.lng, value.lat])
      mapRef.current.easeTo({ center: [value.lng, value.lat], duration: 350 })
    }
  }, [value.lat, value.lng])

  return (
    <div className={`relative overflow-hidden rounded-xl border border-white/12 ${heightClass}`}>
      <div ref={containerRef} className="h-full w-full bg-[#101419]" />
      <div className="pointer-events-none absolute left-3 top-3 rounded-md border border-white/12 bg-[#14161a]/90 px-2.5 py-1 text-[11px] text-[#d1d5db] backdrop-blur-md">
        Click map or drag pin to set exact coordinates
      </div>
    </div>
  )
}
