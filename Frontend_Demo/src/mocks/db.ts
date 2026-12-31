const STORAGE_KEY = 'groundtruth_demo_db_v1'
export interface MockDatabaseState {
  users: User[]
  workers: Worker[]
  incidents: Incident[]
  reports: Report[]
  assignments: Assignment[]
  history: IncidentHistory[]
  verifications: Verification[]
  intelligence: Record<string, IntelligenceResult>
  alerts: AlertItem[]
}
function cloneInitialState(): MockDatabaseState {
  return {
    users: structuredClone(MOCK_USERS),
    workers: structuredClone(MOCK_WORKERS),
    incidents: structuredClone(MOCK_INCIDENTS),
    reports: structuredClone(MOCK_REPORTS),
    assignments: structuredClone(MOCK_ASSIGNMENTS),
    history: structuredClone(MOCK_HISTORY),
    verifications: structuredClone(MOCK_VERIFICATIONS),
    intelligence: structuredClone(MOCK_INTELLIGENCE),
    alerts: structuredClone(MOCK_ALERTS),
  }
}
function loadState(): MockDatabaseState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneInitialState()
    const parsed = JSON.parse(raw) as Partial<MockDatabaseState>
    if (!parsed.incidents || !parsed.users || !parsed.workers) {
      return cloneInitialState()
    }
    return {
      ...cloneInitialState(),
      ...parsed,
    }
  } catch {
    return cloneInitialState()
  }
}

let state: MockDatabaseState = loadState()

export function getDb(): MockDatabaseState {
  return state
}
