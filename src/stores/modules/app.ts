import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface GlobalFilter {
  regionId?: string
  schoolId?: string
  gradeLevel?: string
  subject?: string
  projectId?: string
  dateRange?: [string, string]
  year?: number
  quarter?: number
}

export const useAppStore = defineStore('app', () => {
  // 侧边栏收起状态
  const collapsed = ref(false)

  // 全局筛选条件
  const globalFilter = ref<GlobalFilter>({
    year: new Date().getFullYear(),
    quarter: Math.ceil((new Date().getMonth() + 1) / 3)
  })

  // 主题模式
  const theme = ref<'light' | 'dark'>('light')

  // 页面加载状态
  const loading = ref(false)

  // 面包屑
  const breadcrumbs = ref<{ title: string; path?: string }[]>([])

  // 标签页
  const tabs = ref<{ key: string; title: string; path: string }[]>([])
  const activeTab = ref('')

  // 区域列表（供筛选器使用）
  const regionList = ref<{ id: string; name: string }[]>([])

  // 学校列表
  const schoolList = ref<{ id: string; name: string; regionId: string }[]>([])

  // 学段列表
  const gradeLevelList = ref<{ value: string; label: string }[]>([
    { value: 'primary', label: '小学' },
    { value: 'junior', label: '初中' },
    { value: 'senior', label: '高中' },
    { value: 'vocational', label: '中职' }
  ])

  // 学科列表
  const subjectList = ref<{ value: string; label: string }[]>([
    { value: 'chinese', label: '语文' },
    { value: 'math', label: '数学' },
    { value: 'english', label: '英语' },
    { value: 'physics', label: '物理' },
    { value: 'chemistry', label: '化学' },
    { value: 'biology', label: '生物' },
    { value: 'politics', label: '政治' },
    { value: 'history', label: '历史' },
    { value: 'geography', label: '地理' }
  ])

  /** 切换侧边栏 */
  function toggleCollapsed() {
    collapsed.value = !collapsed.value
  }

  /** 设置全局筛选条件 */
  function setGlobalFilter(filter: Partial<GlobalFilter>) {
    globalFilter.value = { ...globalFilter.value, ...filter }
  }

  /** 重置全局筛选条件 */
  function resetGlobalFilter() {
    globalFilter.value = {
      year: new Date().getFullYear(),
      quarter: Math.ceil((new Date().getMonth() + 1) / 3)
    }
  }

  /** 设置加载状态 */
  function setLoading(status: boolean) {
    loading.value = status
  }

  /** 设置面包屑 */
  function setBreadcrumbs(items: { title: string; path?: string }[]) {
    breadcrumbs.value = items
  }

  /** 添加标签页 */
  function addTab(tab: { key: string; title: string; path: string }) {
    const exists = tabs.value.find(t => t.key === tab.key)
    if (!exists) {
      tabs.value.push(tab)
    }
    activeTab.value = tab.key
  }

  /** 移除标签页 */
  function removeTab(key: string) {
    const index = tabs.value.findIndex(t => t.key === key)
    if (index > -1) {
      tabs.value.splice(index, 1)
      if (activeTab.value === key && tabs.value.length > 0) {
        activeTab.value = tabs.value[Math.max(0, index - 1)].key
      }
    }
  }

  /** 切换主题 */
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  /** 加载区域列表 */
  async function loadRegionList() {
    try {
      const { request } = await import('@/api/request')
      const res = await request.get<{ id: string; name: string }[]>('/common/regions')
      regionList.value = res
    } catch (e) {
      console.error('加载区域列表失败', e)
    }
  }

  /** 加载学校列表 */
  async function loadSchoolList(regionId?: string) {
    try {
      const { request } = await import('@/api/request')
      const res = await request.get<{ id: string; name: string; regionId: string }[]>(
        '/common/schools',
        { regionId }
      )
      schoolList.value = res
    } catch (e) {
      console.error('加载学校列表失败', e)
    }
  }

  // 根据区域过滤学校
  const filteredSchoolList = computed(() => {
    if (!globalFilter.value.regionId) return schoolList.value
    return schoolList.value.filter(s => s.regionId === globalFilter.value.regionId)
  })

  return {
    collapsed,
    globalFilter,
    theme,
    loading,
    breadcrumbs,
    tabs,
    activeTab,
    regionList,
    schoolList,
    gradeLevelList,
    subjectList,
    filteredSchoolList,
    toggleCollapsed,
    setGlobalFilter,
    resetGlobalFilter,
    setLoading,
    setBreadcrumbs,
    addTab,
    removeTab,
    toggleTheme,
    loadRegionList,
    loadSchoolList
  }
})
