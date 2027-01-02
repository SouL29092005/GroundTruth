import { useEffect, useMemo, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import {
  Camera,
  Flame,
  Layers,
  MapPin,
  Maximize2,
  MessageSquare,
  ThumbsUp,
  X,
} from 'lucide-react'
import {
  CATEGORY_META,
  DARK_TILE_STYLE,
  MAP_DEFAULT_CENTER,
  MAP_DEFAULT_ZOOM,
  PRIORITY_META,
} from '@/utils/constants'
import { cn, formatRelativeTime } from '@/utils/cn'
import { CategoryBadge, PriorityBadge, StatusBadge } from '@/components/common/Badges'
import { Button } from '@/components/common/Button'
import type { Incident, IssueCategory } from '@/types'

interface OperationsMapProps {
  incidents: Incident[]
  selectedId?: string | null
  onSelectIncident?: (incident: Incident) => void
  onOpenDetail?: (incident: Incident) => void
  heightClass?: string
  showLayerPanel?: boolean
  colorBy?: 'category' | 'priority'
  compact?: boolean
  onExpand?: () => void
  title?: string
}

const ALL_CATEGORIES = Object.keys(CATEGORY_META) as IssueCategory[]

export function OperationsMap({
  incidents,
  selectedId,
  onSelectIncident,
  onOpenDetail,
  heightClass = 'h-[420px]',
  showLayerPanel = true,
  colorBy = 'category',
  compact = false,
  onExpand,
  title = 'Live City Operations Map',
}: OperationsMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])

  const [layerDrawerOpen, setLayerDrawerOpen] = useState(!compact && showLayerPanel)
  const [showHeatmap, setShowHeatmap] = useState(false)
  const [activeCategories, setActiveCategories] = useState<Set<IssueCategory>>(
    () => new Set(ALL_CATEGORIES),
  )
  const [activeIncident, setActiveIncident] = useState<Incident | null>(null)

  const filteredIncidents = useMemo(
    () => incidents.filter((inc) => activeCategories.has(inc.category)),
    [incidents, activeCategories],
  )

  const categoryCounts = useMemo(() => {
    const map: Record<IssueCategory, number> = {
      pothole: 0,
      water_leakage: 0,
      streetlight: 0,
      garbage: 0,
      drainage: 0,
      public_infrastructure: 0,
    }
    incidents.forEach((inc) => {
      map[inc.category] += 1
    })
    return map
  }, [incidents])

  const selectedIncident = useMemo(() => {
    if (selectedId) {
      return incidents.find((i) => i.id === selectedId) ?? activeIncident
    }
    return activeIncident
  }, [selectedId, incidents, activeIncident])

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: DARK_TILE_STYLE,
      center: MAP_DEFAULT_CENTER,
      zoom: MAP_DEFAULT_ZOOM,
      attributionControl: { compact: true },
    })

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')

    map.on('load', () => {
      map.addSource('incidents-heat', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [],
        },
      })

      map.addLayer({
        id: 'incidents-heatmap-layer',
        type: 'heatmap',
        source: 'incidents-heat',
        layout: {
          visibility: 'none',
        },
        paint: {
          'heatmap-weight': ['interpolate', ['linear'], ['get', 'weight'], 0, 0.2, 100, 1],
          'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, 0.8, 15, 1.8],
          'heatmap-color': [
            'interpolate',
            ['linear'],
            ['heatmap-density'],
            0,
            'rgba(0,0,0,0)',
            0.25,
            'rgba(56,189,248,0.65)',
            0.5,
            'rgba(52,211,153,0.75)',
            0.75,
            'rgba(245,158,11,0.88)',
            1,
            'rgba(244,63,94,0.95)',
          ],
          'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 28, 15, 58],
          'heatmap-opacity': 0.82,
        },
      })
    })

    mapRef.current = map
    return () => {
      markersRef.current.forEach((m) => m.remove())
      markersRef.current = []
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Update heatmap GeoJSON and visibility
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const updateHeat = () => {
      const source = map.getSource('incidents-heat') as maplibregl.GeoJSONSource | undefined
      if (source) {
        source.setData({
          type: 'FeatureCollection',
          features: filteredIncidents.map((inc) => ({
            type: 'Feature' as const,
            properties: { weight: inc.priorityScore },
            geometry: {
              type: 'Point' as const,
              coordinates: [inc.coordinates.lng, inc.coordinates.lat],
            },
          })),
        })
      }
      if (map.getLayer('incidents-heatmap-layer')) {
        map.setLayoutProperty(
          'incidents-heatmap-layer',
          'visibility',
          showHeatmap ? 'visible' : 'none',
        )
      }
    }
    if (map.isStyleLoaded()) updateHeat()
    else map.once('load', updateHeat)
  }, [filteredIncidents, showHeatmap])

  // Render glowing category/priority markers
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []

    filteredIncidents.forEach((inc) => {
      const isSelected = selectedIncident?.id === inc.id
      const color =
        colorBy === 'priority' ? PRIORITY_META[inc.priority].color : CATEGORY_META[inc.category].color

      const el = document.createElement('button')
      el.type = 'button'
      el.setAttribute('aria-label', `${inc.id}: ${inc.title}`)
      el.style.position = 'relative'
      el.style.width = isSelected ? '32px' : '24px'
      el.style.height = isSelected ? '32px' : '24px'
      el.style.borderRadius = '9999px'
      el.style.display = 'flex'
      el.style.alignItems = 'center'
      el.style.justifyContent = 'center'
      el.style.border = `2px solid ${isSelected ? '#ffffff' : color}`
      el.style.background = `${color}38`
      el.style.boxShadow = `0 0 ${isSelected ? '20px' : '12px'} ${color}aa`
      el.style.transition = 'transform 150ms ease'
      el.style.cursor = 'pointer'

      if (inc.priority === 'critical' && inc.status !== 'resolved') {
        const ring = document.createElement('span')
        ring.className = 'gt-pulse-ring'
        ring.style.position = 'absolute'
        ring.style.inset = '-4px'
        ring.style.borderRadius = '9999px'
        ring.style.border = `2px solid ${color}`
        el.appendChild(ring)
      }

      const dot = document.createElement('span')
      dot.style.width = isSelected ? '11px' : '8px'
      dot.style.height = isSelected ? '11px' : '8px'
      dot.style.borderRadius = '9999px'
      dot.style.background = color
      el.appendChild(dot)

      el.addEventListener('click', (e) => {
        e.stopPropagation()
        setActiveIncident(inc)
        onSelectIncident?.(inc)
        map.flyTo({ center: [inc.coordinates.lng, inc.coordinates.lat], zoom: Math.max(map.getZoom(), 13.4), duration: 480 })
      })

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([inc.coordinates.lng, inc.coordinates.lat])
        .addTo(map)
      markersRef.current.push(marker)
    })
  }, [filteredIncidents, colorBy, selectedIncident?.id, onSelectIncident])

  // Fly to selected incident when externally updated
  useEffect(() => {
    const map = mapRef.current
    if (!map || !selectedId) return
    const target = incidents.find((i) => i.id === selectedId)
    if (target) {
      map.flyTo({
        center: [target.coordinates.lng, target.coordinates.lat],
        zoom: Math.max(map.getZoom(), 13.4),
        duration: 500,
      })
    }
  }, [selectedId, incidents])

  const toggleCategory = (cat: IssueCategory) => {
    setActiveCategories((prev) => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next
    })
  }

  const allSelected = activeCategories.size === ALL_CATEGORIES.length

  return (
    <div
      className={cn(
        'gt-card relative overflow-hidden flex flex-col',
        heightClass,
      )}
    >
      {/* Top Overlay Header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-b from-[#0e0f12]/90 via-[#0e0f12]/55 to-transparent p-3.5">
        <div className="pointer-events-auto flex items-center gap-2 min-w-0">
          <h3 className="text-sm font-semibold text-[#f3f4f6] truncate">{title}</h3>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {filteredIncidents.length} active pins
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowHeatmap((v) => !v)}
            className={cn(
              'inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium backdrop-blur-md transition-colors',
              showHeatmap
                ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                : 'border-white/12 bg-[#14161a]/85 text-[#d1d5db] hover:border-white/25',
            )}
          >
            <Flame className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Heatmap</span>
          </button>

          {showLayerPanel && (
            <button
              type="button"
              onClick={() => setLayerDrawerOpen((v) => !v)}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium backdrop-blur-md transition-colors',
                layerDrawerOpen
                  ? 'border-emerald-400/45 bg-emerald-500/18 text-emerald-200'
                  : 'border-white/12 bg-[#14161a]/85 text-[#d1d5db] hover:border-white/25',
              )}
            >
              <Layers className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Layers</span>
            </button>
          )}

          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label="Open full map view"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#14161a]/85 text-[#d1d5db] backdrop-blur-md hover:border-white/25 hover:text-white transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Map Canvas */}
      <div
        ref={containerRef}
        className="w-full h-full bg-[#101419]"
        onClick={() => setActiveIncident(null)}
      />

      {/* Floating Layer Filter Drawer (Echoes Image 1/2/4) */}
      {showLayerPanel && layerDrawerOpen && (
        <div className="gt-glass absolute left-3 top-14 z-20 w-[210px] rounded-xl p-2.5 text-xs hidden sm:block">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-1.5">
            <button
              type="button"
              onClick={() =>
                setActiveCategories(allSelected ? new Set() : new Set(ALL_CATEGORIES))
              }
              className="font-medium text-[#e5e7eb] hover:text-white transition-colors"
            >
              {allSelected ? 'Hide All' : 'Show All'}
            </button>
            <button
              type="button"
              onClick={() => setLayerDrawerOpen(false)}
              aria-label="Close layers"
              className="text-[#6b7280] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-1">
            {ALL_CATEGORIES.map((cat) => {
              const meta = CATEGORY_META[cat]
              const checked = activeCategories.has(cat)
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 transition-colors',
                    checked ? 'bg-white/[0.06] text-[#f3f4f6]' : 'text-[#6b7280] hover:bg-white/[0.03]',
                  )}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0 transition-opacity"
                      style={{
                        backgroundColor: meta.color,
                        opacity: checked ? 1 : 0.3,
                        boxShadow: checked ? `0 0 8px ${meta.color}` : 'none',
                      }}
                    />
                    <span className="truncate">{meta.shortLabel}</span>
                  </span>
                  <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-[#d1d5db]">
                    {categoryCounts[cat]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Heatmap Legend (Echoes Image 4) */}
      {showHeatmap && (
        <div className="gt-glass absolute bottom-3 left-3 z-20 rounded-lg px-3 py-2 text-[10px]">
          <div className="mb-1 font-semibold uppercase tracking-wider text-[#d1d5db]">
            Incident Density
          </div>
          <div
            className="h-1.5 w-32 rounded-full"
            style={{
              background:
                'linear-gradient(90deg, #38bdf8 0%, #34d399 35%, #f59e0b 70%, #f43f5e 100%)',
            }}
          />
          <div className="mt-1 flex justify-between text-[#9ca3af]">
            <span>Low</span>
            <span>Med</span>
            <span>High</span>
          </div>
        </div>
      )}

      {/* Floating Selected Incident Preview Card (Echoes Image 4) */}
      {selectedIncident && (
        <div className="gt-glass absolute bottom-3 right-3 sm:right-12 z-20 w-[calc(100%-24px)] max-w-[300px] rounded-xl p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-mono text-[10px] font-semibold text-[#9ca3af]">
                {selectedIncident.id}
              </span>
              <PriorityBadge priority={selectedIncident.priority} />
            </div>
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setActiveIncident(null)}
              className="text-[#6b7280] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <h4 className="mt-2 text-xs font-semibold text-[#f3f4f6] line-clamp-2">
            {selectedIncident.title}
          </h4>
          <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#9ca3af]">
            <MapPin className="h-3 w-3 shrink-0 text-emerald-400" />
            <span className="truncate">{selectedIncident.locationLabel}</span>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
            <div className="flex items-center gap-3 text-[11px] text-[#9ca3af] tabular-nums">
              <span className="inline-flex items-center gap-1">
                <ThumbsUp className="h-3 w-3" /> {selectedIncident.reportCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <Camera className="h-3 w-3" /> {selectedIncident.images.length}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageSquare className="h-3 w-3" /> {formatRelativeTime(selectedIncident.updatedAt)}
              </span>
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <StatusBadge status={selectedIncident.status} />
            <CategoryBadge category={selectedIncident.category} />
          </div>
          {onOpenDetail && (
            <Button
              size="sm"
              variant="primary"
              className="mt-3 w-full"
              onClick={() => onOpenDetail(selectedIncident)}
            >
              Open Incident Details
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
