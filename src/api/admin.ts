import { request } from './request'
import type { PageResult, PageParams } from '@/types/api'
import type { SchoolInfo, StudentInfo, ModuleInfo, ExpertInfo, ScheduleInfo } from '@/types/business'

// ==================== 模块管理 API ====================
/** 获取模块列表 */
export function getModuleList(params: PageParams & { status?: string; subject?: string }) {
  return request.get<PageResult<ModuleInfo>>('/admin/modules', params)
}

/** 获取模块详情 */
export function getModuleDetail(id: string) {
  return request.get<ModuleInfo>(`/admin/modules/${id}`)
}

/** 创建模块 */
export function createModule(data: Partial<ModuleInfo>) {
  return request.post<ModuleInfo>('/admin/modules', data)
}

/** 更新模块 */
export function updateModule(id: string, data: Partial<ModuleInfo>) {
  return request.put<ModuleInfo>(`/admin/modules/${id}`, data)
}

/** 删除模块 */
export function deleteModule(id: string) {
  return request.delete(`/admin/modules/${id}`)
}

/** 提交模块审核 */
export function submitModuleAudit(id: string) {
  return request.post(`/admin/modules/${id}/submit-audit`)
}

// ==================== 学校管理 API ====================
/** 获取学校列表 */
export function getSchoolList(params: PageParams & { regionId?: string; category?: string }) {
  return request.get<PageResult<SchoolInfo>>('/admin/schools', params)
}

/** 获取学校详情 */
export function getSchoolDetail(id: string) {
  return request.get<SchoolInfo>(`/admin/schools/${id}`)
}

/** 创建学校 */
export function createSchool(data: Partial<SchoolInfo>) {
  return request.post<SchoolInfo>('/admin/schools', data)
}

/** 更新学校 */
export function updateSchool(id: string, data: Partial<SchoolInfo>) {
  return request.put<SchoolInfo>(`/admin/schools/${id}`, data)
}

/** 删除学校 */
export function deleteSchool(id: string) {
  return request.delete(`/admin/schools/${id}`)
}

// ==================== 学员管理 API ====================
/** 获取学员列表 */
export function getStudentList(params: PageParams & { schoolId?: string; subject?: string }) {
  return request.get<PageResult<StudentInfo>>('/admin/students', params)
}

/** 获取学员详情 */
export function getStudentDetail(id: string) {
  return request.get<StudentInfo>(`/admin/students/${id}`)
}

/** 创建学员 */
export function createStudent(data: Partial<StudentInfo>) {
  return request.post<StudentInfo>('/admin/students', data)
}

/** 更新学员 */
export function updateStudent(id: string, data: Partial<StudentInfo>) {
  return request.put<StudentInfo>(`/admin/students/${id}`, data)
}

/** 删除学员 */
export function deleteStudent(id: string) {
  return request.delete(`/admin/students/${id}`)
}

/** 批量导入学员 */
export function importStudents(file: File) {
  return request.upload('/admin/students/import', file)
}

// ==================== 专家管理 API ====================
/** 获取专家列表 */
export function getExpertList(params: PageParams & { role?: string; level?: string }) {
  return request.get<PageResult<ExpertInfo>>('/admin/experts', params)
}

/** 获取专家详情 */
export function getExpertDetail(id: string) {
  return request.get<ExpertInfo>(`/admin/experts/${id}`)
}

/** 创建专家 */
export function createExpert(data: Partial<ExpertInfo>) {
  return request.post<ExpertInfo>('/admin/experts', data)
}

/** 更新专家 */
export function updateExpert(id: string, data: Partial<ExpertInfo>) {
  return request.put<ExpertInfo>(`/admin/experts/${id}`, data)
}

/** 删除专家 */
export function deleteExpert(id: string) {
  return request.delete(`/admin/experts/${id}`)
}

// ==================== 排课管理 API ====================
/** 获取排课列表 */
export function getScheduleList(params: PageParams & { moduleId?: string; dateRange?: [string, string] }) {
  return request.get<PageResult<ScheduleInfo>>('/admin/schedules', params)
}

/** 获取排课详情 */
export function getScheduleDetail(id: string) {
  return request.get<ScheduleInfo>(`/admin/schedules/${id}`)
}

/** 创建排课 */
export function createSchedule(data: Partial<ScheduleInfo>) {
  return request.post<ScheduleInfo>('/admin/schedules', data)
}

/** 更新排课 */
export function updateSchedule(id: string, data: Partial<ScheduleInfo>) {
  return request.put<ScheduleInfo>(`/admin/schedules/${id}`, data)
}

/** 删除排课 */
export function deleteSchedule(id: string) {
  return request.delete(`/admin/schedules/${id}`)
}

// ==================== 通用 API ====================
/** 获取区域列表 */
export function getRegions() {
  return request.get<{ id: string; name: string }[]>('/common/regions')
}

/** 获取学校下拉列表 */
export function getSchoolOptions(regionId?: string) {
  return request.get<{ id: string; name: string }[]>('/common/schools', { regionId })
}

/** 获取学科列表 */
export function getSubjects() {
  return request.get<{ value: string; label: string }[]>('/common/subjects')
}

/** 获取专家下拉列表 */
export function getExpertOptions(params?: { role?: string }) {
  return request.get<{ id: string; name: string }[]>('/common/experts', params)
}
