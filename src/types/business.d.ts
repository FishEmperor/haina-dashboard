/** ==================== 业务实体类型定义 ==================== */

/** 学校信息 */
export interface SchoolInfo {
  id: string
  schoolCode: string
  schoolName: string
  province: string
  city: string
  district?: string
  region: string
  gradeLevel: string
  schoolCategory: string
  schoolGrade?: string
  gradeTrend?: string
  renewalIntention?: string
  customerManager?: string
  leaderName?: string
  contactPhone?: string
  teacherCount: number
  contractTeacherCount: number
  cooperationDate?: string
  status: number
  createTime: string
}

/** 学员信息 */
export interface StudentInfo {
  id: string
  studentCode: string
  studentName: string
  phone?: string
  email?: string
  schoolId: string
  schoolName: string
  teachingGroupId?: string
  teachingGroupName?: string
  subject: string
  gradeLevel?: string
  teachingYears?: number
  title?: string
  userId?: string
  status: number
  createTime: string
}

/** 模块信息 */
export interface ModuleInfo {
  id: string
  moduleCode: string
  moduleName: string
  subject: string
  gradeLevel: string
  moduleType?: string
  classHours: number
  moduleStatus: string
  startDate?: string
  endDate?: string
  studyForm: string
  tutorId?: string
  tutorName?: string
  description?: string
  coverImage?: string
  videoUrl?: string
  resourceStatus?: string
  sortOrder: number
  createTime: string
}

/** 专家信息 */
export interface ExpertInfo {
  id: string
  name: string
  subject: string
  role: string
  expertLevel?: string
  organization?: string
  title?: string
  honors?: string
  introduction?: string
  phone?: string
  photo?: string
  canPublicize: boolean
  assistant?: string
  address?: string
  profileComplete: number
  status: number
  createTime: string
}

/** 学习记录 */
export interface LearningRecord {
  id: string
  studentId: string
  studentName: string
  schoolId: string
  schoolName: string
  moduleId: string
  moduleName: string
  semester: string
  attendanceStatus?: string
  attendanceRate: number
  liveWatchRate: number
  replayWatchRate: number
  videoProgress: number
  learningDuration: number
  homeworkSubmitted: boolean
  homeworkScore?: number
  isExcellent: boolean
  commentCount: number
  evaluationCount: number
  preTestScore?: number
  personalStatus: string
  completeTime?: string
}

/** 学校统计数据 */
export interface SchoolStatistics {
  id: string
  schoolId: string
  statDate: string
  statType: string
  totalStudents: number
  activeStudents: number
  moduleCount: number
  avgAttendanceRate: number
  avgHomeworkRate: number
  avgSatisfaction: number
  totalLearningHours: number
  excellentHomeworkCount: number
  healthScore: number
}

/** 教研组信息 */
export interface TeachingGroupInfo {
  id: string
  groupName: string
  schoolId: string
  schoolName: string
  subject: string
  leaderId?: string
  leaderName?: string
  memberCount: number
}

/** 勾选情况 */
export interface SelectionInfo {
  id: string
  semester: string
  schoolId: string
  schoolName: string
  region: string
  gradeLevel: string
  leaderName?: string
  intention?: string
  stageRecord?: string
  actualProject?: string
  selectedModules: string[]
  selectionDate: string
}

/** 足迹信息 */
export interface FootprintInfo {
  id: string
  semester: string
  schoolId: string
  schoolName: string
  deliveredSubjects: string[]
  taskStudentCount: number
  deliveredModuleCount: number
  trainingPhotos?: string[]
  studyPhotos?: string[]
  surveySummary?: string
  satisfaction: number
  commentTeachers?: string[]
  excellentStudents?: string[]
  tutorComments?: string
  createTime: string
}

/** 劳务费申请 */
export interface FinanceFeeInfo {
  id: string
  moduleCode: string
  moduleName: string
  scheduleDate: string
  expertId: string
  expertName: string
  feeType: string
  feeStandard?: number
  homeworkDate?: string
  homeworkCount?: number
  transportDetail?: string
  feeAmount: number
  idCard?: string
  bankName?: string
  bankCard?: string
  flowStatus: string
  transferScreenshot?: string
  feeVoucher?: string[]
}

/** 结算信息 */
export interface SettlementInfo {
  id: string
  period: string
  schoolId: string
  schoolName: string
  schoolCategory: string
  moduleCount: number
  qualifiedModule: number
  taskStudentCount: number
  qualifiedStudent: number
  qualifiedRate: number
  baseAmount: number
  bonusAmount: number
  deductAmount: number
  finalAmount: number
  status: string
  detail?: any
}

/** 课程安排 */
export interface ScheduleInfo {
  id: string
  moduleCode: string
  moduleName: string
  subject: string
  scheduleDate: string
  classTime: string
  hostSchool?: string
  location: string
  classNumber?: string
  lesson1Type?: string
  lesson1Teacher?: string
  lesson1Content?: string
  lesson2Type?: string
  lesson2Teacher?: string
  lesson2Content?: string
  lectureTopic?: string
  recordingRoom: boolean
  techSupport?: string
  expertAttend?: string
  liveLink?: string
  backupLiveLink?: string
  executeStatus: string
  liveLinkStatus: boolean
  remark?: string
}

/** 提问信息 */
export interface QuestionInfo {
  id: string
  moduleId: string
  moduleName: string
  studentId: string
  studentName: string
  schoolName: string
  title: string
  content: string
  images?: string[]
  status: string
  answerCount: number
  viewCount: number
  isFeatured: boolean
  createTime: string
}

/** 回答信息 */
export interface AnswerInfo {
  id: string
  questionId: string
  answererId: string
  answererName: string
  answererRole: string
  content: string
  isAccepted: boolean
  helpfulCount: number
  createTime: string
}
