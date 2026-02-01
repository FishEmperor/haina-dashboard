/** ==================== 用户与权限类型定义 ==================== */

/** 用户信息 */
export interface UserInfo {
  id: string
  username: string
  name: string
  avatar?: string
  phone?: string
  email?: string
  roles: string[]
  permissions: string[]
  schoolId?: string
  schoolName?: string
  regionId?: string
  regionName?: string
  status: number
  createTime: string
}

/** 登录表单 */
export interface LoginForm {
  username: string
  password: string
  captcha?: string
  remember?: boolean
}

/** 登录响应 */
export interface LoginResult {
  token: string
  refreshToken?: string
  expiresIn: number
  userInfo: UserInfo
}

/** 角色信息 */
export interface RoleInfo {
  id: string
  roleCode: string
  roleName: string
  description?: string
  permissions: string[]
  status: number
  createTime: string
}

/** 菜单信息 */
export interface MenuItem {
  id: string
  parentId?: string
  name: string
  path: string
  component?: string
  icon?: string
  title: string
  hidden?: boolean
  keepAlive?: boolean
  sort: number
  children?: MenuItem[]
}

/** 权限信息 */
export interface PermissionInfo {
  id: string
  permCode: string
  permName: string
  type: 'menu' | 'button' | 'api'
  parentId?: string
  children?: PermissionInfo[]
}
