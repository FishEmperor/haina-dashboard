/** 统一API响应结构 */
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  timestamp: number
}

/** 分页请求参数 */
export interface PageParams {
  page: number
  pageSize: number
  [key: string]: any
}

/** 分页响应结构 */
export interface PageResult<T> {
  records: T[]
  total: number
  size: number
  current: number
  pages: number
}

/** 通用筛选参数 */
export interface FilterParams {
  startDate?: string
  endDate?: string
  schoolCategory?: string
  gradeLevel?: string
  subject?: string
  keyword?: string
}

/** 通用ID参数 */
export interface IdParam {
  id: string | number
}

/** 通用排序参数 */
export interface SortParam {
  field: string
  order: 'ascend' | 'descend'
}

/** 通用选项 */
export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
  children?: SelectOption[]
}

/** 文件上传响应 */
export interface UploadResult {
  url: string
  name: string
  size: number
}
