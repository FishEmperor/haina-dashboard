import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { setupRouterGuards } from './guards'

// 静态路由
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', hidden: true }
  },
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/error/403.vue'),
    meta: { title: '无权限', hidden: true }
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '页面不存在', hidden: true }
  }
]

// 404 catch-all 路由（动态路由加载后再添加）
export const notFoundRoute: RouteRecordRaw = {
  path: '/:pathMatch(.*)*',
  redirect: '/404',
  meta: { hidden: true }
}

// 动态路由（根据权限加载）
export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/components/layout/AppLayout/index.vue'),
    redirect: '/dashboard/global-metrics',
    children: [
      // ==================== 决策驾驶舱 ====================
      {
        path: '/dashboard',
        name: 'Dashboard',
        redirect: '/dashboard/global-metrics',
        meta: {
          title: '决策驾驶舱',
          icon: 'DashboardOutlined',
          roles: ['admin', 'general_manager', 'project_manager', 'customer_manager', 'region_admin']
        },
        children: [
          {
            path: 'global-metrics',
            name: 'GlobalMetrics',
            component: () => import('@/views/dashboard/GlobalMetrics/index.vue'),
            meta: { title: '核心全局指标卡', code: 'DB-01' }
          },
          {
            path: 'region-heatmap',
            name: 'RegionHeatmap',
            component: () => import('@/views/dashboard/RegionHeatmap/index.vue'),
            meta: { title: '区域/学段成效热力图', code: 'DB-02' }
          },
          {
            path: 'trend-analysis',
            name: 'TrendAnalysis',
            component: () => import('@/views/dashboard/TrendAnalysis/index.vue'),
            meta: { title: '模块交付与学习趋势图', code: 'DB-03' }
          },
          {
            path: 'school-grade',
            name: 'SchoolGrade',
            component: () => import('@/views/dashboard/SchoolGrade/index.vue'),
            meta: { title: '学校等级分布圆环图', code: 'DB-04' }
          },
          {
            path: 'key-issues',
            name: 'KeyIssues',
            component: () => import('@/views/dashboard/KeyIssues/index.vue'),
            meta: { title: '关键问题排行榜', code: 'DB-05' }
          },
          {
            path: 'roi-analysis',
            name: 'ROIAnalysis',
            component: () => import('@/views/dashboard/ROIAnalysis/index.vue'),
            meta: { title: '战略价值-ROI分析', code: 'DB-06', roles: ['admin', 'general_manager', 'project_manager'] }
          },
          {
            path: 'resource-efficiency',
            name: 'ResourceEfficiency',
            component: () => import('@/views/dashboard/ResourceEfficiency/index.vue'),
            meta: { title: '战略价值-资源效能', code: 'DB-07', roles: ['admin', 'general_manager', 'project_manager'] }
          },
          {
            path: 'customer-success',
            name: 'CustomerSuccess',
            component: () => import('@/views/dashboard/CustomerSuccess/index.vue'),
            meta: { title: '客户成功看板', code: 'DB-08' }
          },
          {
            path: 'service-operation',
            name: 'ServiceOperation',
            component: () => import('@/views/dashboard/ServiceOperation/index.vue'),
            meta: { title: '服务运营看板', code: 'DB-09' }
          }
        ]
      },
      // ==================== 管理作战室 ====================
      {
        path: '/management',
        name: 'Management',
        redirect: '/management/region-admin',
        meta: {
          title: '管理作战室',
          icon: 'TeamOutlined',
          roles: ['admin', 'general_manager', 'project_manager', 'region_admin', 'school_admin', 'teaching_leader']
        },
        children: [
          {
            path: 'region-admin',
            name: 'RegionAdmin',
            component: () => import('@/views/management/RegionAdmin/index.vue'),
            meta: { title: '区域管理员视图', code: 'DB-10', roles: ['admin', 'region_admin'] }
          },
          {
            path: 'school-admin',
            name: 'SchoolAdmin',
            component: () => import('@/views/management/SchoolAdmin/index.vue'),
            meta: { title: '学校管理员视图', code: 'DB-11', roles: ['admin', 'school_admin', 'region_admin'] }
          },
          {
            path: 'teaching-group',
            name: 'TeachingGroup',
            component: () => import('@/views/management/TeachingGroup/index.vue'),
            meta: { title: '教研组长视图', code: 'DB-12', roles: ['admin', 'teaching_leader', 'school_admin'] }
          }
        ]
      },
      // ==================== 个人成长台 ====================
      {
        path: '/personal',
        name: 'Personal',
        redirect: '/personal/calendar',
        meta: {
          title: '个人成长台',
          icon: 'UserOutlined',
          roles: ['student']
        },
        children: [
          {
            path: 'calendar',
            name: 'PersonalCalendar',
            component: () => import('@/views/personal/Calendar/index.vue'),
            meta: { title: '我的研习日历', code: 'DB-13' }
          },
          {
            path: 'current-task',
            name: 'CurrentTask',
            component: () => import('@/views/personal/CurrentTask/index.vue'),
            meta: { title: '当前任务卡', code: 'DB-14' }
          },
          {
            path: 'learning-profile',
            name: 'LearningProfile',
            component: () => import('@/views/personal/LearningProfile/index.vue'),
            meta: { title: '我的学习档案', code: 'DB-15' }
          }
        ]
      },
      // ==================== 课程部看板 ====================
      {
        path: '/course',
        name: 'Course',
        redirect: '/course/resource-lifecycle',
        meta: {
          title: '课程部看板',
          icon: 'ReadOutlined',
          roles: ['admin', 'general_manager', 'project_manager', 'subject_assistant', 'course_designer']
        },
        children: [
          {
            path: 'resource-lifecycle',
            name: 'ResourceLifecycle',
            component: () => import('@/views/course/ResourceLifecycle/index.vue'),
            meta: { title: '模块资源全生命周期监控', code: 'DB-16' }
          },
          {
            path: 'training-operation',
            name: 'TrainingOperation',
            component: () => import('@/views/course/TrainingOperation/index.vue'),
            meta: { title: '培训执行实时运营', code: 'DB-17' }
          },
          {
            path: 'learning-effect',
            name: 'LearningEffect',
            component: () => import('@/views/course/LearningEffect/index.vue'),
            meta: { title: '学员学习效果分析', code: 'DB-18' }
          },
          {
            path: 'expert-resource',
            name: 'ExpertResource',
            component: () => import('@/views/course/ExpertResource/index.vue'),
            meta: { title: '专家资源统筹与联络', code: 'DB-19' }
          },
          {
            path: 'finance-tracking',
            name: 'FinanceTracking',
            component: () => import('@/views/course/FinanceTracking/index.vue'),
            meta: { title: '财务流程跟踪', code: 'DB-20', roles: ['admin', 'finance', 'project_manager'] }
          },
          {
            path: 'school-leader',
            name: 'SchoolLeaderBoard',
            component: () => import('@/views/course/SchoolLeader/index.vue'),
            meta: { title: '学校负责人看板', code: 'DB-22' }
          },
          {
            path: 'expert-efficiency',
            name: 'ExpertEfficiency',
            component: () => import('@/views/course/ExpertEfficiency/index.vue'),
            meta: { title: '专家资源效能看板', code: 'DB-23' }
          }
        ]
      },
      // ==================== 其他功能 ====================
      {
        path: '/features',
        name: 'Features',
        redirect: '/features/qa-box',
        meta: {
          title: '其他功能',
          icon: 'AppstoreOutlined'
        },
        children: [
          {
            path: 'qa-box',
            name: 'QABox',
            component: () => import('@/views/features/QABox/index.vue'),
            meta: { title: '提问箱', code: 'FN-01' }
          },
          {
            path: 'selection-table',
            name: 'SelectionTable',
            component: () => import('@/views/features/SelectionTable/index.vue'),
            meta: { title: '勾选情况表', code: 'FN-02', roles: ['admin', 'project_manager', 'region_admin'] }
          },
          {
            path: 'footprint-table',
            name: 'FootprintTable',
            component: () => import('@/views/features/FootprintTable/index.vue'),
            meta: { title: '足迹信息表', code: 'FN-03', roles: ['admin', 'project_manager', 'school_admin'] }
          },
          {
            path: 'settlement-table',
            name: 'SettlementTable',
            component: () => import('@/views/features/SettlementTable/index.vue'),
            meta: { title: '结算表', code: 'FN-04', roles: ['admin', 'finance', 'project_manager'] }
          }
        ]
      },
      // ==================== 数据管理 ====================
      {
        path: '/admin',
        name: 'Admin',
        redirect: '/admin/region',
        meta: {
          title: '数据管理',
          icon: 'DatabaseOutlined',
          roles: ['admin', 'general_manager', 'project_manager', 'subject_assistant']
        },
        children: [
          // 基础数据
          {
            path: 'region',
            name: 'RegionManage',
            component: () => import('@/views/admin/RegionManage/index.vue'),
            meta: { title: '区域管理', parentTitle: '基础数据' }
          },
          {
            path: 'school',
            name: 'SchoolManage',
            component: () => import('@/views/admin/SchoolManage/index.vue'),
            meta: { title: '学校管理', parentTitle: '基础数据' }
          },
          {
            path: 'teacher',
            name: 'TeacherManage',
            component: () => import('@/views/admin/TeacherManage/index.vue'),
            meta: { title: '教师管理', parentTitle: '基础数据' }
          },
          {
            path: 'expert',
            name: 'ExpertManage',
            component: () => import('@/views/admin/ExpertManage/index.vue'),
            meta: { title: '专家管理', parentTitle: '基础数据' }
          },
          // 培训管理
          {
            path: 'module',
            name: 'ModuleManage',
            component: () => import('@/views/admin/ModuleManage/index.vue'),
            meta: { title: '模块管理', parentTitle: '培训管理' }
          },
          {
            path: 'schedule',
            name: 'ScheduleManage',
            component: () => import('@/views/admin/ScheduleManage/index.vue'),
            meta: { title: '培训安排', parentTitle: '培训管理' }
          },
          // 财务管理
          {
            path: 'contract',
            name: 'ContractManage',
            component: () => import('@/views/admin/ContractManage/index.vue'),
            meta: { title: '合同管理', parentTitle: '财务管理', roles: ['admin', 'finance'] }
          },
          {
            path: 'invoice',
            name: 'InvoiceManage',
            component: () => import('@/views/admin/InvoiceManage/index.vue'),
            meta: { title: '发票管理', parentTitle: '财务管理', roles: ['admin', 'finance'] }
          },
          {
            path: 'payment',
            name: 'PaymentManage',
            component: () => import('@/views/admin/PaymentManage/index.vue'),
            meta: { title: '回款管理', parentTitle: '财务管理', roles: ['admin', 'finance'] }
          },
          {
            path: 'labor-fee',
            name: 'LaborFeeManage',
            component: () => import('@/views/admin/LaborFeeManage/index.vue'),
            meta: { title: '劳务费管理', parentTitle: '财务管理', roles: ['admin', 'finance'] }
          },
          // 效果管理
          {
            path: 'feedback',
            name: 'FeedbackManage',
            component: () => import('@/views/admin/FeedbackManage/index.vue'),
            meta: { title: '反馈管理', parentTitle: '效果管理' }
          },
          {
            path: 'learning-record',
            name: 'LearningRecord',
            component: () => import('@/views/admin/LearningRecord/index.vue'),
            meta: { title: '学习记录', parentTitle: '效果管理' }
          },
          {
            path: 'certificate',
            name: 'CertificateManage',
            component: () => import('@/views/admin/CertificateManage/index.vue'),
            meta: { title: '证书管理', parentTitle: '效果管理' }
          },
          // 预警管理
          {
            path: 'alert-rule',
            name: 'AlertRule',
            component: () => import('@/views/admin/AlertRule/index.vue'),
            meta: { title: '预警规则', parentTitle: '预警管理', roles: ['admin'] }
          },
          {
            path: 'alert-record',
            name: 'AlertRecord',
            component: () => import('@/views/admin/AlertRecord/index.vue'),
            meta: { title: '预警记录', parentTitle: '预警管理' }
          },
          {
            path: 'operation-log',
            name: 'OperationLog',
            component: () => import('@/views/admin/OperationLog/index.vue'),
            meta: { title: '操作日志', parentTitle: '系统日志' }
          }
        ]
      },
      // ==================== 系统设置 ====================
      {
        path: '/system',
        name: 'System',
        redirect: '/system/user',
        meta: {
          title: '系统设置',
          icon: 'SettingOutlined',
          roles: ['admin']
        },
        children: [
          {
            path: 'user',
            name: 'SystemUser',
            component: () => import('@/views/system/UserManage/index.vue'),
            meta: { title: '用户管理' }
          },
          {
            path: 'role',
            name: 'SystemRole',
            component: () => import('@/views/system/RoleManage/index.vue'),
            meta: { title: '角色管理' }
          },
          {
            path: 'menu',
            name: 'SystemMenu',
            component: () => import('@/views/system/MenuManage/index.vue'),
            meta: { title: '菜单管理' }
          },
          {
            path: 'dict',
            name: 'SystemDict',
            component: () => import('@/views/system/DictManage/index.vue'),
            meta: { title: '字典管理' }
          },
          {
            path: 'config',
            name: 'SystemConfig',
            component: () => import('@/views/system/SystemConfig/index.vue'),
            meta: { title: '系统配置' }
          }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior: () => ({ left: 0, top: 0 })
})

setupRouterGuards(router)

export default router
