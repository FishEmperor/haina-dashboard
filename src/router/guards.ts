import type { Router } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { asyncRoutes, constantRoutes, notFoundRoute } from './index'
import { usePermissionStore } from '@/stores/modules/permission'

NProgress.configure({ showSpinner: false })

let routesAdded = false

export function setupRouterGuards(router: Router) {
  router.beforeEach(async (to, _from, next) => {
    NProgress.start()

    // 设置页面标题
    document.title = to.meta.title ? `${to.meta.title} - 海纳研习系统` : '海纳研习系统'

    // 开发模式：直接加载所有路由，跳过登录验证
    if (!routesAdded) {
      routesAdded = true

      // 初始化 permission store，使菜单能够正常显示
      const permissionStore = usePermissionStore()
      permissionStore.$patch({
        routes: constantRoutes.concat(asyncRoutes),
        addRoutes: asyncRoutes
      })

      asyncRoutes.forEach(route => router.addRoute(route))
      router.addRoute(notFoundRoute) // catch-all 放在最后
      next({ ...to, replace: true })
    } else {
      next()
    }
  })

  router.afterEach(() => {
    NProgress.done()
  })

  router.onError((error) => {
    console.error('路由错误:', error)
    NProgress.done()
  })
}
