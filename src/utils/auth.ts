const TOKEN_KEY = 'haina_token'
const REFRESH_TOKEN_KEY = 'haina_refresh_token'
const USER_KEY = 'haina_user'

/** 获取Token */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

/** 设置Token */
export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

/** 移除Token */
export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

/** 获取RefreshToken */
export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

/** 设置RefreshToken */
export function setRefreshToken(token: string): void {
  localStorage.setItem(REFRESH_TOKEN_KEY, token)
}

/** 获取用户信息 */
export function getUserFromStorage(): any {
  const user = localStorage.getItem(USER_KEY)
  return user ? JSON.parse(user) : null
}

/** 设置用户信息 */
export function setUserToStorage(user: any): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

/** 检查是否登录 */
export function isLoggedIn(): boolean {
  return !!getToken()
}
