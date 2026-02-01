import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { GlobalMetricsData, AlertItem, RegionHeatmapData, TrendChartData, SchoolGradeDistribution, ROIAnalysisData } from '@/types/dashboard'
import { request } from '@/api/request'

export const useDashboardStore = defineStore('dashboard', () => {
  // 全局核心指标
  const globalMetrics = ref<GlobalMetricsData | null>(null)
  const globalMetricsLoading = ref(false)

  // 预警信息
  const alerts = ref<AlertItem[]>([])
  const alertsLoading = ref(false)

  // 区域热力图数据
  const regionHeatmap = ref<RegionHeatmapData | null>(null)
  const regionHeatmapLoading = ref(false)

  // 趋势图数据
  const trendData = ref<TrendChartData | null>(null)
  const trendLoading = ref(false)

  // 学校等级分布
  const schoolGradeDistribution = ref<SchoolGradeDistribution | null>(null)
  const schoolGradeLoading = ref(false)

  // ROI分析数据
  const roiAnalysis = ref<ROIAnalysisData | null>(null)
  const roiLoading = ref(false)

  /** 加载全局核心指标 */
  async function loadGlobalMetrics(params?: { year?: number; quarter?: number }) {
    globalMetricsLoading.value = true
    try {
      const res = await request.get<GlobalMetricsData>('/dashboard/global-metrics', params)
      globalMetrics.value = res
      return res
    } finally {
      globalMetricsLoading.value = false
    }
  }

  /** 加载预警信息 */
  async function loadAlerts(params?: { type?: string; level?: string }) {
    alertsLoading.value = true
    try {
      const res = await request.get<AlertItem[]>('/dashboard/alerts', params)
      alerts.value = res
      return res
    } finally {
      alertsLoading.value = false
    }
  }

  /** 加载区域热力图数据 */
  async function loadRegionHeatmap(params?: { dimension?: string; gradeLevel?: string }) {
    regionHeatmapLoading.value = true
    try {
      const res = await request.get<RegionHeatmapData>('/dashboard/region-heatmap', params)
      regionHeatmap.value = res
      return res
    } finally {
      regionHeatmapLoading.value = false
    }
  }

  /** 加载趋势数据 */
  async function loadTrendData(params?: { type?: string; dateRange?: [string, string] }) {
    trendLoading.value = true
    try {
      const res = await request.get<TrendChartData>('/dashboard/trend-analysis', params)
      trendData.value = res
      return res
    } finally {
      trendLoading.value = false
    }
  }

  /** 加载学校等级分布 */
  async function loadSchoolGradeDistribution(params?: { regionId?: string }) {
    schoolGradeLoading.value = true
    try {
      const res = await request.get<SchoolGradeDistribution>('/dashboard/school-grade', params)
      schoolGradeDistribution.value = res
      return res
    } finally {
      schoolGradeLoading.value = false
    }
  }

  /** 加载ROI分析数据 */
  async function loadROIAnalysis(params?: { year?: number; regionId?: string }) {
    roiLoading.value = true
    try {
      const res = await request.get<ROIAnalysisData>('/dashboard/roi-analysis', params)
      roiAnalysis.value = res
      return res
    } finally {
      roiLoading.value = false
    }
  }

  /** 重置所有数据 */
  function resetAll() {
    globalMetrics.value = null
    alerts.value = []
    regionHeatmap.value = null
    trendData.value = null
    schoolGradeDistribution.value = null
    roiAnalysis.value = null
  }

  return {
    globalMetrics,
    globalMetricsLoading,
    alerts,
    alertsLoading,
    regionHeatmap,
    regionHeatmapLoading,
    trendData,
    trendLoading,
    schoolGradeDistribution,
    schoolGradeLoading,
    roiAnalysis,
    roiLoading,
    loadGlobalMetrics,
    loadAlerts,
    loadRegionHeatmap,
    loadTrendData,
    loadSchoolGradeDistribution,
    loadROIAnalysis,
    resetAll
  }
})
