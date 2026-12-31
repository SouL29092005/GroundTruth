export type UserRole = 'citizen' | 'admin' | 'worker'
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
