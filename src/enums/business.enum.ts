// ==================== 业务枚举定义 ====================

/** 模块状态 */
export enum ModuleStatusEnum {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed'
}

export const ModuleStatusOptions = [
  { label: '待开始', value: ModuleStatusEnum.PENDING },
  { label: '进行中', value: ModuleStatusEnum.IN_PROGRESS },
  { label: '已结束', value: ModuleStatusEnum.COMPLETED }
]

/** 学段 */
export enum GradeLevelEnum {
  PRIMARY = 'primary',
  JUNIOR = 'junior',
  SENIOR = 'senior'
}

export const GradeLevelOptions = [
  { label: '小学', value: GradeLevelEnum.PRIMARY },
  { label: '初中', value: GradeLevelEnum.JUNIOR },
  { label: '高中', value: GradeLevelEnum.SENIOR }
]

/** 学校类别 */
export enum SchoolCategoryEnum {
  SELF_OPERATED = 'self_operated',
  SERVICE = 'service',
  MARKET = 'market'
}

export const SchoolCategoryOptions = [
  { label: '自营校', value: SchoolCategoryEnum.SELF_OPERATED },
  { label: '服务校', value: SchoolCategoryEnum.SERVICE },
  { label: '市场校', value: SchoolCategoryEnum.MARKET }
]

/** 学校等级 */
export enum SchoolGradeEnum {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D'
}

export const SchoolGradeOptions = [
  { label: 'A类(优秀)', value: SchoolGradeEnum.A, color: '#52c41a' },
  { label: 'B类(良好)', value: SchoolGradeEnum.B, color: '#1890ff' },
  { label: 'C类(一般)', value: SchoolGradeEnum.C, color: '#faad14' },
  { label: 'D类(需关注)', value: SchoolGradeEnum.D, color: '#ff4d4f' }
]

/** 等级变化趋势 */
export enum GradeTrendEnum {
  UP = 'up',
  STABLE = 'stable',
  DOWN = 'down'
}

export const GradeTrendOptions = [
  { label: '上升', value: GradeTrendEnum.UP, icon: 'ArrowUpOutlined', color: '#52c41a' },
  { label: '持平', value: GradeTrendEnum.STABLE, icon: 'MinusOutlined', color: '#8c8c8c' },
  { label: '下降', value: GradeTrendEnum.DOWN, icon: 'ArrowDownOutlined', color: '#ff4d4f' }
]

/** 续约意向 */
export enum RenewalIntentionEnum {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
  UNKNOWN = 'unknown'
}

export const RenewalIntentionOptions = [
  { label: '高', value: RenewalIntentionEnum.HIGH, color: '#52c41a' },
  { label: '中', value: RenewalIntentionEnum.MEDIUM, color: '#faad14' },
  { label: '低', value: RenewalIntentionEnum.LOW, color: '#ff4d4f' },
  { label: '未知', value: RenewalIntentionEnum.UNKNOWN, color: '#8c8c8c' }
]

/** 研习形式 */
export enum StudyFormEnum {
  LIVE = 'live',
  REPLAY = 'replay',
  HYBRID = 'hybrid'
}

export const StudyFormOptions = [
  { label: '直播', value: StudyFormEnum.LIVE },
  { label: '录播', value: StudyFormEnum.REPLAY },
  { label: '混合', value: StudyFormEnum.HYBRID }
]

/** 个人模块状态 */
export enum PersonalModuleStatusEnum {
  PENDING_PREVIEW = 'pending_preview',
  PENDING_TRAINING = 'pending_training',
  PENDING_HOMEWORK = 'pending_homework',
  COMPLETED = 'completed',
  OVERDUE = 'overdue'
}

export const PersonalModuleStatusOptions = [
  { label: '待预习', value: PersonalModuleStatusEnum.PENDING_PREVIEW, color: '#1890ff' },
  { label: '待参训', value: PersonalModuleStatusEnum.PENDING_TRAINING, color: '#faad14' },
  { label: '待提交作业', value: PersonalModuleStatusEnum.PENDING_HOMEWORK, color: '#722ed1' },
  { label: '已完成', value: PersonalModuleStatusEnum.COMPLETED, color: '#52c41a' },
  { label: '已逾期', value: PersonalModuleStatusEnum.OVERDUE, color: '#ff4d4f' }
]

/** 资源生命周期状态 */
export enum ResourceLifecycleEnum {
  VIDEO_SHOOTING = 'video_shooting',
  VIDEO_REVIEWING = 'video_reviewing',
  INTRO_WRITING = 'intro_writing',
  INTRO_REVIEWING = 'intro_reviewing',
  PUBLISHED = 'published'
}

export const ResourceLifecycleOptions = [
  { label: '视频拍摄中', value: ResourceLifecycleEnum.VIDEO_SHOOTING },
  { label: '视频审核中', value: ResourceLifecycleEnum.VIDEO_REVIEWING },
  { label: '简介撰写中', value: ResourceLifecycleEnum.INTRO_WRITING },
  { label: '简介审核中', value: ResourceLifecycleEnum.INTRO_REVIEWING },
  { label: '已上架', value: ResourceLifecycleEnum.PUBLISHED }
]

/** 费用流程状态 */
export enum FinanceFlowStatusEnum {
  PENDING_APPLY = 'pending_apply',
  PENDING_APPROVE = 'pending_approve',
  PENDING_PAY = 'pending_pay',
  PAID = 'paid',
  ARCHIVED = 'archived'
}

export const FinanceFlowStatusOptions = [
  { label: '待申请', value: FinanceFlowStatusEnum.PENDING_APPLY, color: '#8c8c8c' },
  { label: '待审批', value: FinanceFlowStatusEnum.PENDING_APPROVE, color: '#1890ff' },
  { label: '待发放', value: FinanceFlowStatusEnum.PENDING_PAY, color: '#faad14' },
  { label: '已发放', value: FinanceFlowStatusEnum.PAID, color: '#52c41a' },
  { label: '凭证归档', value: FinanceFlowStatusEnum.ARCHIVED, color: '#722ed1' }
]

/** 费用类型 */
export enum FeeTypeEnum {
  LECTURE = 'lecture',
  TRANSPORT = 'transport',
  ACCOMMODATION = 'accommodation',
  HOMEWORK_REVIEW = 'homework_review'
}

export const FeeTypeOptions = [
  { label: '课酬', value: FeeTypeEnum.LECTURE },
  { label: '交通费', value: FeeTypeEnum.TRANSPORT },
  { label: '住宿费', value: FeeTypeEnum.ACCOMMODATION },
  { label: '作业批改', value: FeeTypeEnum.HOMEWORK_REVIEW }
]

/** 提问状态 */
export enum QuestionStatusEnum {
  PENDING = 'pending',
  ANSWERED = 'answered',
  ACCEPTED = 'accepted',
  CLOSED = 'closed'
}

export const QuestionStatusOptions = [
  { label: '待回答', value: QuestionStatusEnum.PENDING, color: '#faad14' },
  { label: '已回答', value: QuestionStatusEnum.ANSWERED, color: '#1890ff' },
  { label: '已采纳', value: QuestionStatusEnum.ACCEPTED, color: '#52c41a' },
  { label: '已关闭', value: QuestionStatusEnum.CLOSED, color: '#8c8c8c' }
]

/** 结算状态 */
export enum SettlementStatusEnum {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  CONFIRMING = 'confirming',
  CONFIRMED = 'confirmed'
}

export const SettlementStatusOptions = [
  { label: '待结算', value: SettlementStatusEnum.PENDING, color: '#8c8c8c' },
  { label: '待审核', value: SettlementStatusEnum.REVIEWING, color: '#1890ff' },
  { label: '待确认', value: SettlementStatusEnum.CONFIRMING, color: '#faad14' },
  { label: '已确认', value: SettlementStatusEnum.CONFIRMED, color: '#52c41a' }
]

/** 专家角色 */
export enum ExpertRoleEnum {
  CHIEF_TUTOR = 'chief_tutor',
  MODULE_TUTOR = 'module_tutor',
  COMMENT_EXPERT = 'comment_expert'
}

export const ExpertRoleOptions = [
  { label: '总导师', value: ExpertRoleEnum.CHIEF_TUTOR },
  { label: '模块导师', value: ExpertRoleEnum.MODULE_TUTOR },
  { label: '点评专家', value: ExpertRoleEnum.COMMENT_EXPERT }
]

/** 专家等级 */
export enum ExpertLevelEnum {
  SENIOR = 'senior',
  CORE = 'core',
  NEW = 'new'
}

export const ExpertLevelOptions = [
  { label: '资深', value: ExpertLevelEnum.SENIOR, color: '#722ed1' },
  { label: '核心', value: ExpertLevelEnum.CORE, color: '#1890ff' },
  { label: '新晋', value: ExpertLevelEnum.NEW, color: '#52c41a' }
]

/** 预警类型 */
export enum AlertTypeEnum {
  LOW_ATTENDANCE = 'low_attendance',
  LOW_HOMEWORK = 'low_homework',
  LOW_SATISFACTION = 'low_satisfaction',
  FEE_DELAY = 'fee_delay',
  CONTACT_REMIND = 'contact_remind'
}

export const AlertTypeOptions = [
  { label: '参训率低', value: AlertTypeEnum.LOW_ATTENDANCE, color: '#ff4d4f' },
  { label: '作业率低', value: AlertTypeEnum.LOW_HOMEWORK, color: '#faad14' },
  { label: '满意度低', value: AlertTypeEnum.LOW_SATISFACTION, color: '#722ed1' },
  { label: '费用滞留', value: AlertTypeEnum.FEE_DELAY, color: '#1890ff' },
  { label: '联络提醒', value: AlertTypeEnum.CONTACT_REMIND, color: '#13c2c2' }
]

/** 对接阶段 */
export enum ContactStageEnum {
  INITIAL = 'initial',
  DEEP = 'deep',
  SIGNING = 'signing',
  SIGNED = 'signed'
}

export const ContactStageOptions = [
  { label: '初步接触', value: ContactStageEnum.INITIAL },
  { label: '深入洽谈', value: ContactStageEnum.DEEP },
  { label: '签约中', value: ContactStageEnum.SIGNING },
  { label: '已签约', value: ContactStageEnum.SIGNED }
]

/** 立项状态 */
export enum ProjectStatusEnum {
  APPROVED = 'approved',
  PENDING = 'pending',
  NOT_APPROVED = 'not_approved'
}

export const ProjectStatusOptions = [
  { label: '已立项', value: ProjectStatusEnum.APPROVED, color: '#52c41a' },
  { label: '待立项', value: ProjectStatusEnum.PENDING, color: '#faad14' },
  { label: '未立项', value: ProjectStatusEnum.NOT_APPROVED, color: '#8c8c8c' }
]

/** 风险等级 */
export enum RiskLevelEnum {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}

export const RiskLevelOptions = [
  { label: '高', value: RiskLevelEnum.HIGH, color: '#ff4d4f' },
  { label: '中', value: RiskLevelEnum.MEDIUM, color: '#faad14' },
  { label: '低', value: RiskLevelEnum.LOW, color: '#52c41a' }
]

/** 联络方式 */
export enum ContactTypeEnum {
  PHONE = 'phone',
  WECHAT = 'wechat',
  VISIT = 'visit',
  EMAIL = 'email'
}

export const ContactTypeOptions = [
  { label: '电话', value: ContactTypeEnum.PHONE },
  { label: '微信', value: ContactTypeEnum.WECHAT },
  { label: '拜访', value: ContactTypeEnum.VISIT },
  { label: '邮件', value: ContactTypeEnum.EMAIL }
]
