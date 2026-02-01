import { request } from './request'
import type { PageResult } from '@/types/api'
import type {
  GlobalMetricsData,
  AlertItem,
  RegionHeatmapData,
  TrendChartData,
  SchoolGradeDistribution,
  ROIAnalysisData,
  CustomerHealthData
} from '@/types/dashboard'

/** 获取全局核心指标 */
export function getGlobalMetrics(params?: { year?: number; quarter?: number }) {
  return request.get<GlobalMetricsData>('/dashboard/global-metrics', params)
}

/** 获取预警列表 */
export function getAlertList(params?: { type?: string; level?: string }) {
  return request.get<AlertItem[]>('/dashboard/alerts', params)
}

/** 获取区域热力图数据 */
export function getRegionHeatmap(params?: { dimension?: string; gradeLevel?: string }) {
  return request.get<RegionHeatmapData>('/dashboard/region-heatmap', params)
}

/** 获取趋势分析数据 */
export function getTrendAnalysis(params?: { type?: string; dateRange?: [string, string] }) {
  return request.get<TrendChartData>('/dashboard/trend-analysis', params)
}

/** 获取学校等级分布 */
export function getSchoolGradeDistribution(params?: { regionId?: string }) {
  return request.get<SchoolGradeDistribution>('/dashboard/school-grade', params)
}

/** 获取关键问题排行 */
export function getKeyIssues(params?: { limit?: number; type?: string }) {
  return request.get<any[]>('/dashboard/key-issues', params)
}

/** 获取ROI分析数据 */
export function getROIAnalysis(params?: { year?: number; regionId?: string }) {
  return request.get<ROIAnalysisData>('/dashboard/roi-analysis', params)
}

/** 获取资源效能数据 */
export function getResourceEfficiency(params?: { year?: number }) {
  return request.get<any>('/dashboard/resource-efficiency', params)
}

/** 获取客户成功看板数据 */
export function getCustomerSuccess(params?: { regionId?: string }) {
  return request.get<CustomerHealthData>('/dashboard/customer-success', params)
}

/** 获取服务运营看板数据 */
export function getServiceOperation(params?: { dateRange?: [string, string] }) {
  return request.get<any>('/dashboard/service-operation', params)
}

/** 获取区域管理员视图数据 */
export function getRegionAdminData(params?: { regionId: string }) {
  return request.get<any>('/dashboard/region-admin', params)
}

/** 获取学校管理员视图数据 */
export function getSchoolAdminData(params?: { schoolId: string }) {
  return request.get<any>('/dashboard/school-admin', params)
}

/** 获取教研组长视图数据 */
export function getTeachingGroupData(params?: { groupId: string }) {
  return request.get<any>('/dashboard/teaching-group', params)
}
