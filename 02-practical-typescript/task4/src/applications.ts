export type ApplicationStatus = 'new' | 'approved' | 'rejected'

export type Application = {
  id: string
  status: ApplicationStatus
}

export const applications: Application[] = [
  { id: 'app-1', status: 'new' },
  { id: 'app-2', status: 'approved' },
  { id: 'app-3', status: 'new' },
  { id: 'app-4', status: 'rejected' },
  { id: 'app-5', status: 'approved' },
]
