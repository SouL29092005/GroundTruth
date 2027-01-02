import type { IncidentStatus, IssueCategory, PriorityLevel, AssignmentStatus } from '@/types'

export const CATEGORY_META: Record<
  IssueCategory,
  {
    label: string
    shortLabel: string
    color: string
    bgTint: string
    borderTint: string
    department: string
    description: string
  }
> = {
  pothole: {
    label: 'Potholes & Damaged Roads',
    shortLabel: 'Roads',
    color: '#f43f5e',
    bgTint: 'rgba(244, 63, 94, 0.14)',
    borderTint: 'rgba(244, 63, 94, 0.35)',
    department: 'Road Maintenance Division',
    description: 'Surface cracks, sinkholes, eroded asphalt, and damaged curbs.',
  },
  water_leakage: {
    label: 'Water Leakage',
    shortLabel: 'Water',
    color: '#38bdf8',
    bgTint: 'rgba(56, 189, 248, 0.14)',
    borderTint: 'rgba(56, 189, 248, 0.35)',
    department: 'Municipal Water Authority',
    description: 'Burst mains, valve leaks, overflowing hydrants, and pressure loss.',
  },
  streetlight: {
    label: 'Broken Streetlights',
    shortLabel: 'Lighting',
    color: '#a78bfa',
    bgTint: 'rgba(167, 139, 250, 0.14)',
    borderTint: 'rgba(167, 139, 250, 0.35)',
    department: 'Electrical & Lighting Grid',
    description: 'Dark corridors, flickering poles, exposed wiring, and signal faults.',
  },
  garbage: {
    label: 'Garbage Accumulation',
    shortLabel: 'Sanitation',
    color: '#fb923c',
    bgTint: 'rgba(251, 146, 60, 0.14)',
    borderTint: 'rgba(251, 146, 60, 0.35)',
    department: 'Sanitation & Waste Ops',
    description: 'Illegal dumping, overflowing bins, missed pickups, and debris.',
  },
  drainage: {
    label: 'Drainage Problems',
    shortLabel: 'Drainage',
    color: '#34d399',
    bgTint: 'rgba(52, 211, 153, 0.14)',
    borderTint: 'rgba(52, 211, 153, 0.35)',
    department: 'Stormwater & Drainage Dept',
    description: 'Clogged storm grates, waterlogging, sewer odor, and open manholes.',
  },
  public_infrastructure: {
    label: 'Damaged Infrastructure',
    shortLabel: 'Civic Assets',
    color: '#f59e0b',
    bgTint: 'rgba(245, 158, 11, 0.14)',
    borderTint: 'rgba(245, 158, 11, 0.35)',
    department: 'Public Works & Assets',
    description: 'Broken benches, guardrails, footbridges, signage, and transit shelters.',
  },
}

export const PRIORITY_META: Record<
  PriorityLevel,
  { label: string; color: string; bgTint: string; borderTint: string; rank: number }
> = {
  critical: {
    label: 'Critical',
    color: '#fb7185',
    bgTint: 'rgba(244, 63, 94, 0.16)',
    borderTint: 'rgba(244, 63, 94, 0.4)',
    rank: 4,
  },
  high: {
    label: 'High',
    color: '#fbbf24',
    bgTint: 'rgba(245, 158, 11, 0.15)',
    borderTint: 'rgba(245, 158, 11, 0.38)',
    rank: 3,
  },
  medium: {
    label: 'Medium',
    color: '#38bdf8',
    bgTint: 'rgba(56, 189, 248, 0.14)',
    borderTint: 'rgba(56, 189, 248, 0.35)',
    rank: 2,
  },
  low: {
    label: 'Low',
    color: '#34d399',
    bgTint: 'rgba(52, 211, 153, 0.14)',
    borderTint: 'rgba(52, 211, 153, 0.32)',
    rank: 1,
  },
}

export const STATUS_META: Record<
  IncidentStatus,
  { label: string; color: string; bgTint: string; borderTint: string }
> = {
  reported: {
    label: 'Reported',
    color: '#9ca3af',
    bgTint: 'rgba(156, 163, 175, 0.12)',
    borderTint: 'rgba(156, 163, 175, 0.28)',
  },
  under_review: {
    label: 'Under Review',
    color: '#a78bfa',
    bgTint: 'rgba(167, 139, 250, 0.14)',
    borderTint: 'rgba(167, 139, 250, 0.35)',
  },
  assigned: {
    label: 'Assigned',
    color: '#38bdf8',
    bgTint: 'rgba(56, 189, 248, 0.14)',
    borderTint: 'rgba(56, 189, 248, 0.35)',
  },
  in_progress: {
    label: 'In Progress',
    color: '#fbbf24',
    bgTint: 'rgba(245, 158, 11, 0.15)',
    borderTint: 'rgba(245, 158, 11, 0.35)',
  },
  pending_verification: {
    label: 'Verify Repair',
    color: '#fb923c',
    bgTint: 'rgba(251, 146, 60, 0.15)',
    borderTint: 'rgba(251, 146, 60, 0.38)',
  },
  resolved: {
    label: 'Resolved',
    color: '#34d399',
    bgTint: 'rgba(52, 211, 153, 0.14)',
    borderTint: 'rgba(52, 211, 153, 0.35)',
  },
  disputed: {
    label: 'Disputed',
    color: '#fb7185',
    bgTint: 'rgba(244, 63, 94, 0.15)',
    borderTint: 'rgba(244, 63, 94, 0.38)',
  },
}

export const ASSIGNMENT_STATUS_META: Record<
  AssignmentStatus,
  { label: string; color: string; bgTint: string; borderTint: string }
> = {
  pending: {
    label: 'Pending Acceptance',
    color: '#fbbf24',
    bgTint: 'rgba(245, 158, 11, 0.14)',
    borderTint: 'rgba(245, 158, 11, 0.35)',
  },
  accepted: {
    label: 'Accepted',
    color: '#38bdf8',
    bgTint: 'rgba(56, 189, 248, 0.14)',
    borderTint: 'rgba(56, 189, 248, 0.35)',
  },
  in_progress: {
    label: 'In Progress',
    color: '#a78bfa',
    bgTint: 'rgba(167, 139, 250, 0.14)',
    borderTint: 'rgba(167, 139, 250, 0.35)',
  },
  completed: {
    label: 'Completed',
    color: '#34d399',
    bgTint: 'rgba(52, 211, 153, 0.14)',
    borderTint: 'rgba(52, 211, 153, 0.35)',
  },
  rejected: {
    label: 'Rejected',
    color: '#fb7185',
    bgTint: 'rgba(244, 63, 94, 0.14)',
    borderTint: 'rgba(244, 63, 94, 0.35)',
  },
}

export const LOCALITIES = [
  'North District',
  'Downtown Corridor',
  'Riverside Area',
  'Westside Heights',
  'South Industrial',
  'Eastgate Park',
  'Central Transit Hub',
  'University Quarter',
] as const

export const MAP_DEFAULT_CENTER: [number, number] = [-122.143, 37.4419] // Palo Alto civic demo grid (echoing ref images)
export const MAP_DEFAULT_ZOOM = 12.2

export const DARK_TILE_STYLE = {
  version: 8 as const,
  name: 'GroundTruth Dark Matter',
  sources: {
    'carto-dark': {
      type: 'raster' as const,
      tiles: [
        'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
        'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
        'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
      ],
      tileSize: 256,
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    },
  },
  layers: [
    {
      id: 'carto-dark-layer',
      type: 'raster' as const,
      source: 'carto-dark',
      minzoom: 0,
      maxzoom: 20,
      paint: {
        'raster-brightness-max': 0.96,
        'raster-saturation': -0.15,
        'raster-hue-rotate': 12,
      },
    },
  ],
}

export const DEMO_PASSWORD = 'password123'

export const DEMO_ACCOUNTS = [
  {
    role: 'admin' as const,
    email: 'admin@groundtruth.demo',
    password: DEMO_PASSWORD,
    label: 'City Administrator',
    description: 'Full command center, intelligence panel, map & assignments.',
  },
  {
    role: 'citizen' as const,
    email: 'citizen@groundtruth.demo',
    password: DEMO_PASSWORD,
    label: 'Citizen Reporter',
    description: 'Submit reports, duplicate check, track & verify repairs.',
  },
  {
    role: 'worker' as const,
    email: 'worker@groundtruth.demo',
    password: DEMO_PASSWORD,
    label: 'Field Worker',
    description: 'Manage assigned tasks, upload repair evidence & update status.',
  },
]
