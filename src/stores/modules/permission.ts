import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { asyncRoutes, constantRoutes } from '@/router'

export const usePermissionStore = defineStore('permission', () => {
  const routes = ref<RouteRecordRaw[]>([])
  const addRoutes = ref<RouteRecordRaw[]>([])

  const menuList = computed(() => {
    return routes.value.filter(route => !route.meta?.hidden)
  })

  /** 检查是否有权限 */
  function hasPermission(roles: string[], route: RouteRecordRaw): boolean {
    if (route.meta?.roles) {
      return roles.some(role => (route.meta?.roles as string[]).includes(role))
    }
    return true
  }

  /** 过滤异步路由 */
  function filterAsyncRoutes(routes: RouteRecordRaw[], roles: string[]): RouteRecordRaw[] {
    const res: RouteRecordRaw[] = []
    routes.forEach(route => {
      const tmp = { ...route }
      if (hasPermission(roles, tmp)) {
        if (tmp.children) {
          tmp.children = filterAsyncRoutes(tmp.children, roles)
        }
        res.push(tmp)
      }
    })
    return res
  }

  /** 生成路由 */
  async function generateRoutes(roles: string[]): Promise<RouteRecordRaw[]> {
    let accessedRoutes: RouteRecordRaw[]
    if (roles.includes('admin')) {
      // admin角色拥有所有权限
      accessedRoutes = asyncRoutes
    } else {
      accessedRoutes = filterAsyncRoutes(asyncRoutes, roles)
    }
    addRoutes.value = accessedRoutes
    routes.value = constantRoutes.concat(accessedRoutes)
    return accessedRoutes
  }

  /** 重置路由 */
  function resetRoutes() {
    addRoutes.value = []
    routes.value = constantRoutes
  }

  /** 检查权限 */
  function checkPermission(requiredRoles: string[]): boolean {
    const userStore = useUserStore()
    const roles = userStore.roles
    if (roles.includes('admin')) return true
    return requiredRoles.some(role => roles.includes(role))
  }

  return {
    routes,
    addRoutes,
    menuList,
    generateRoutes,
    resetRoutes,
    hasPermission: checkPermission
  }
})

// 避免循环依赖
import { useUserStore } from './user'
