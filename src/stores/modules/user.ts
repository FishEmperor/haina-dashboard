import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@/types/user'
import { getToken, setToken, removeToken, setRefreshToken, getUserFromStorage, setUserToStorage } from '@/utils/auth'
import { request } from '@/api/request'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(getToken())
  const userInfo = ref<UserInfo | null>(getUserFromStorage())

  const roles = computed(() => userInfo.value?.roles || [])
  const permissions = computed(() => userInfo.value?.permissions || [])
  const isLoggedIn = computed(() => !!token.value)

  /** 登录 */
  async function login(username: string, password: string) {
    const res = await request.post<{ token: string; refreshToken: string; userInfo: UserInfo }>(
      '/auth/login',
      { username, password }
    )
    token.value = res.token
    setToken(res.token)
    setRefreshToken(res.refreshToken)
    userInfo.value = res.userInfo
    setUserToStorage(res.userInfo)
    return res
  }

  /** 获取用户信息 */
  async function getUserInfo() {
    const res = await request.get<UserInfo>('/auth/user-info')
    userInfo.value = res
    setUserToStorage(res)
    return res
  }

  /** 登出 */
  async function logout() {
    try {
      await request.post('/auth/logout')
    } catch (e) {
      // 忽略登出接口错误
    } finally {
      token.value = null
      userInfo.value = null
      removeToken()
    }
  }

  /** 刷新Token */
  async function refreshToken() {
    const res = await request.post<{ token: string }>('/auth/refresh-token')
    token.value = res.token
    setToken(res.token)
    return res.token
  }

  /** 修改密码 */
  async function changePassword(oldPassword: string, newPassword: string) {
    await request.post('/auth/change-password', { oldPassword, newPassword })
  }

  /** 更新用户信息 */
  async function updateUserInfo(data: Partial<UserInfo>) {
    const res = await request.put<UserInfo>('/auth/user-info', data)
    userInfo.value = res
    setUserToStorage(res)
    return res
  }

  return {
    token,
    userInfo,
    roles,
    permissions,
    isLoggedIn,
    login,
    getUserInfo,
    logout,
    refreshToken,
    changePassword,
    updateUserInfo
  }
})
