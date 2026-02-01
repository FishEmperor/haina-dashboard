import dayjs from 'dayjs'

/** 格式化数字，添加千分位 */
export function formatNumber(value: number | string, precision = 0): string {
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return '-'
  return num.toLocaleString('zh-CN', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision
  })
}

/** 格式化金额 */
export function formatMoney(value: number | string, precision = 2, prefix = '¥'): string {
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return '-'
  return `${prefix}${formatNumber(num, precision)}`
}

/** 格式化百分比 */
export function formatPercent(value: number | string, precision = 1): string {
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return '-'
  return `${num.toFixed(precision)}%`
}

/** 格式化日期 */
export function formatDate(date: string | Date | null | undefined, format = 'YYYY-MM-DD'): string {
  if (!date) return '-'
  return dayjs(date).format(format)
}

/** 格式化日期时间 */
export function formatDateTime(date: string | Date | null | undefined): string {
  return formatDate(date, 'YYYY-MM-DD HH:mm:ss')
}

/** 格式化时间 */
export function formatTime(date: string | Date | null | undefined): string {
  return formatDate(date, 'HH:mm:ss')
}

/** 格式化相对时间 */
export function formatRelativeTime(date: string | Date): string {
  const now = dayjs()
  const target = dayjs(date)
  const diffMinutes = now.diff(target, 'minute')
  const diffHours = now.diff(target, 'hour')
  const diffDays = now.diff(target, 'day')

  if (diffMinutes < 1) return '刚刚'
  if (diffMinutes < 60) return `${diffMinutes}分钟前`
  if (diffHours < 24) return `${diffHours}小时前`
  if (diffDays < 7) return `${diffDays}天前`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}周前`
  return formatDate(date)
}

/** 格式化文件大小 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/** 格式化时长（分钟转小时分钟） */
export function formatDuration(minutes: number): string {
  if (!minutes || minutes <= 0) return '-'
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours === 0) return `${mins}分钟`
  if (mins === 0) return `${hours}小时`
  return `${hours}小时${mins}分钟`
}

/** 格式化课时数 */
export function formatClassHours(hours: number): string {
  if (!hours || hours <= 0) return '-'
  return `${hours}课时`
}

/** 格式化手机号（中间4位隐藏） */
export function formatPhone(phone: string): string {
  if (!phone || phone.length !== 11) return phone || '-'
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/** 格式化身份证号（中间隐藏） */
export function formatIdCard(idCard: string): string {
  if (!idCard || idCard.length < 15) return idCard || '-'
  return idCard.replace(/(\d{4})\d+(\d{4})/, '$1**********$2')
}

/** 格式化银行卡号（只显示后4位） */
export function formatBankCard(card: string): string {
  if (!card || card.length < 4) return card || '-'
  return `**** **** **** ${card.slice(-4)}`
}

/** 截断文本 */
export function truncate(text: string, length: number, suffix = '...'): string {
  if (!text) return ''
  if (text.length <= length) return text
  return text.slice(0, length) + suffix
}

/** 获取趋势文本 */
export function getTrendText(value: number, prefix = ''): string {
  if (value === 0) return '持平'
  const sign = value > 0 ? '+' : ''
  return `${prefix}${sign}${value}%`
}

/** 获取等级颜色 */
export function getGradeColor(grade: string): string {
  const colors: Record<string, string> = {
    A: '#52c41a',
    B: '#1890ff',
    C: '#faad14',
    D: '#ff4d4f'
  }
  return colors[grade] || '#8c8c8c'
}

/** 获取趋势颜色 */
export function getTrendColor(trend: 'up' | 'down' | 'flat' | string): string {
  const colors: Record<string, string> = {
    up: '#52c41a',
    down: '#ff4d4f',
    flat: '#8c8c8c'
  }
  return colors[trend] || '#8c8c8c'
}

/** 获取状态颜色 */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    success: '#52c41a',
    warning: '#faad14',
    danger: '#ff4d4f',
    error: '#ff4d4f',
    info: '#1890ff',
    default: '#8c8c8c',
    processing: '#1890ff',
    pending: '#faad14',
    completed: '#52c41a'
  }
  return colors[status] || '#1890ff'
}
