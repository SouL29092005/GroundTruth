export const authService = {
  async demoLogin(role: UserRole): Promise<ApiResponse<User>> {
    await simulateDelay(220)
    const db = getDb()
    const user = db.users.find((u) => u.role === role)
    if (!user) {
      throw new Error(`Demo user for role "${role}" is unavailable.`)
    }
    return wrapMockResponse(user, 220)
  },
