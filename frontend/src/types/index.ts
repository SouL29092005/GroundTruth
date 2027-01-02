export type UserRole = 'citizen' | 'admin' | 'worker'

export type IssueCategory =
  | 'pothole'
  | 'water_leakage'
  | 'streetlight'
  | 'garbage'
  | 'drainage'
  | 'public_infrastructure'

export type IncidentStatus =
  | 'reported'
  | 'under_review'
  | 'assigned'
  | 'in_progress'
  | 'pending_verification'
  | 'resolved'
  | 'disputed'

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low'

export type AssignmentStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'in_progress'
  | 'completed'

export type VerificationStatus = 'pending' | 'confirmed' | 'disputed'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  phone?: string
  avatarInitials: string
  department?: string
  locality?: string
  createdAt: string
}

export interface Coordinates {
  lat: number
  lng: number
}

export interface Report {
  id: string
  incidentId?: string
  citizenId: string
  citizenName: string
  category: IssueCategory
  title: string
  description: string
  severity: PriorityLevel
  locationLabel: string
  locality: string
  coordinates: Coordinates
  images: string[]
  status: IncidentStatus
  additionalNotes?: string
  createdAt: string
  updatedAt: string
}

export interface IncidentHistory {
  id: string
  incidentId: string
  timestamp: string
  actorName: string
  actorRole: UserRole | 'system'
  action: string
  note?: string
  fromStatus?: IncidentStatus
  toStatus?: IncidentStatus
}

export interface SimilarIncident {
  incidentId: string
  title: string
  category: IssueCategory
  categoryMatch: boolean
  distanceMeters: number
  textSimilarity: number // 0 - 100
  imageSimilarity: number // 0 - 100
  temporalScore: number // 0 - 100
  overallScore: number // 0 - 100
  status: IncidentStatus
  locationLabel: string
  reportCount: number
  createdAt: string
  explanation: string
}

export interface IntelligenceResult {
  incidentId: string
  simulated: true
  modelLabel: string
  predictedCategory: IssueCategory
  detectionConfidence: number // 0 - 100
  imageRecognitionLabel: string
  estimatedSeverityScore: number // 0 - 100
  suggestedPriority: PriorityLevel
  embeddingModelHint: string
  analyzedAt: string
  pipelineSummary: {
    imageRecognition: string
    postgisSearchRadiusM: number
    textSimilarityMethod: string
    imageSimilarityMethod: string
    timeWindowHours: number
    weights: {
      geo: number
      text: number
      image: number
      category: number
      time: number
    }
  }
  similarIncidents: SimilarIncident[]
}

export interface Worker {
  id: string
  name: string
  email: string
  phone: string
  department: string
  roleTitle: string
  avatarInitials: string
  availability: 'available' | 'busy' | 'off_duty'
  rating: number
  activeAssignments: number
  completedAssignments: number
  avgResolutionHours: number
  localityZone: string
}

export interface Assignment {
  id: string
  incidentId: string
  incidentTitle: string
  category: IssueCategory
  locationLabel: string
  workerId: string
  workerName: string
  department: string
  priority: PriorityLevel
  status: AssignmentStatus
  assignedBy: string
  assignedAt: string
  acceptedAt?: string
  completedAt?: string
  rejectedReason?: string
  repairNotes?: string
  progressPercent: number
  beforeImages: string[]
  afterImages: string[]
  updatedAt: string
}

export interface Verification {
  id: string
  incidentId: string
  citizenId: string
  citizenName: string
  status: VerificationStatus
  rating?: number
  feedback?: string
  submittedAt: string
}

export interface Incident {
  id: string
  title: string
  category: IssueCategory
  description: string
  locationLabel: string
  locality: string
  coordinates: Coordinates
  priority: PriorityLevel
  priorityScore: number // 0 - 100
  status: IncidentStatus
  reportCount: number
  supportingReportIds: string[]
  reporterIds: string[]
  images: string[]
  beforeImages: string[]
  afterImages: string[]
  assignedDepartment?: string
  assignedWorkerId?: string
  assignedWorkerName?: string
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  estimatedResolutionHours?: number
}

export interface AlertItem {
  id: string
  incidentId: string
  time: string
  title: string
  location: string
  description: string
  severity: 'critical' | 'warning' | 'info'
}

export interface AnalyticsSnapshot {
  totalIncidents: number
  openIncidents: number
  highPriorityIncidents: number
  resolvedIncidents: number
  pendingAssignments: number
  avgResolutionHours: number
  resolutionRate: number
  citizenSatisfaction: number
  trendData: Array<{
    date: string
    reported: number
    resolved: number
    critical: number
  }>
  hourlyEnergyOrLoad: Array<{
    slot: string
    reports: number
  }>
  responseTimeTrend: Array<{
    label: string
    hours: number
  }>
  satisfactionTrend: Array<{
    label: string
    score: number
  }>
  categoryDistribution: Array<{
    category: IssueCategory
    label: string
    count: number
    color: string
  }>
  priorityDistribution: Array<{
    priority: PriorityLevel
    label: string
    count: number
    color: string
  }>
  localityDistribution: Array<{
    locality: string
    total: number
    open: number
    resolved: number
  }>
  workerPerformance: Array<{
    workerName: string
    completed: number
    avgHours: number
    slaRate: number
  }>
}

export interface DuplicateCandidateRequest {
  category: IssueCategory
  title: string
  description: string
  coordinates: Coordinates
  severity: PriorityLevel
}

export interface ApiResponse<T> {
  data: T
  meta: {
    source: 'mock' | 'api'
    timestamp: string
    simulatedLatencyMs?: number
  }
}

export interface IncidentFilterParams {
  search?: string
  category?: IssueCategory | 'all'
  status?: IncidentStatus | 'all'
  priority?: PriorityLevel | 'all'
  locality?: string | 'all'
  sortBy?: 'newest' | 'oldest' | 'priority' | 'reports'
}
