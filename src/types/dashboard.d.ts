/** ==================== 看板数据类型定义 ==================== */

/** 指标卡数据 */
export interface MetricCardData {
  label: string
  value: number | string
  unit?: string
  trend?: 'up' | 'down' | 'flat'
  trendValue?: number
  trendPercent?: number
  status?: 'normal' | 'warning' | 'danger'
  icon?: string
}

/** 累计交付指标 */
export interface DeliveryMetrics {
  schoolCount: number
  studentCount: number
  moduleCount: number
  totalHours: number
  schoolTrend?: number
  studentTrend?: number
}

/** 活跃指标 */
export interface ActiveMetrics {
  activeModules: number
  activeSchools: number
  activeStudents: number
  moduleTrend?: number
  schoolTrend?: number
  studentTrend?: number
}

/** 健康度指标 */
export interface HealthMetrics {
  avgAttendanceRate: number
  avgHomeworkRate: number
  avgSatisfaction: number
  attendanceTrend?: number
  homeworkTrend?: number
  satisfactionTrend?: number
}

/** 预警统计 */
export interface AlertStats {
  lowAttendance: number
  lowHomework: number
  lowSatisfaction: number
  total: number
}

/** 全局指标数据 */
export interface GlobalMetricsData {
  cumulative: DeliveryMetrics
  active: ActiveMetrics
  health: HealthMetrics
  alerts: AlertStats
}

/** 预警项 */
export interface AlertItem {
  id: string
  type: 'attendance' | 'homework' | 'satisfaction'
  level: 'warning' | 'danger'
  targetType: 'school' | 'student' | 'module'
  targetId: string
  targetName: string
  value: number
  threshold: number
  message: string
  status: 'pending' | 'processing' | 'resolved'
  createTime: string
}

/** 排行榜项 */
export interface RankingItem {
  rank: number
  id: string
  name: string
  value: number
  unit?: string
  change?: number
  changeType?: 'up' | 'down' | 'flat'
  extra?: Record<string, any>
}

/** 区域热力图数据 */
export interface RegionHeatmapData {
  regionCode: string
  regionName: string
  schoolCount: number
  studentCount: number
  compositeIndex: number
  attendanceRate: number
  homeworkRate: number
  satisfaction: number
  level?: 'province' | 'city' | 'district'
}

/** 学段矩阵数据 */
export interface GradeMatrixData {
  gradeLevel: string
  subject: string
  value: number
  schoolCount: number
  studentCount: number
}

/** 趋势数据点 */
export interface TrendDataPoint {
  date: string
  value: number
  [key: string]: any
}

/** 趋势图数据 */
export interface TrendChartData {
  dates: string[]
  moduleCount: number[]
  attendanceRate: number[]
  homeworkRate: number[]
  satisfaction: number[]
}

/** 学校等级分布 */
export interface SchoolGradeDistribution {
  grade: 'A' | 'B' | 'C' | 'D'
  count: number
  percentage: number
  trend: 'up' | 'down' | 'flat'
  change: number
}

/** 图表数据点 */
export interface ChartDataPoint {
  name: string
  value: number
  [key: string]: any
}

/** 饼图/环形图数据 */
export interface PieChartData {
  name: string
  value: number
  color?: string
  percentage?: number
}

/** ROI分析数据 */
export interface ROIAnalysisData {
  profitRate: number
  customerValue: number
  behaviorTransfer: number
  moduleProfit: ChartDataPoint[]
  customerValueDistribution: PieChartData[]
}

/** 资源效能数据 */
export interface ResourceEfficiencyData {
  tutorMatrix: {
    tutorId: string
    tutorName: string
    workload: number
    satisfaction: number
    efficiency: number
  }[]
  knowledgeAssets: RankingItem[]
}

/** 客户健康度数据 */
export interface CustomerHealthData {
  healthDistribution: PieChartData[]
  churnRiskList: {
    schoolId: string
    schoolName: string
    riskScore: number
    riskFactors: string[]
  }[]
  upsellOpportunities: {
    schoolId: string
    schoolName: string
    opportunityScore: number
    recommendation: string
  }[]
}

/** 图例配置 */
export interface LegendConfig {
  name: string
  min: number
  max: number
  color: string
}
