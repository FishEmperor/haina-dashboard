import { createApp } from 'vue'
import Antd from 'ant-design-vue'
import * as AntdIcons from '@ant-design/icons-vue'
import App from './App.vue'
import router from './router'
import pinia from './stores'

// 样式
import 'ant-design-vue/dist/reset.css'
import './assets/styles/global.less'

const app = createApp(App)

// 注册所有图标组件
Object.keys(AntdIcons).forEach(key => {
  const icon = (AntdIcons as any)[key]
  if (icon && typeof icon === 'object' && icon.name) {
    app.component(key, icon)
  }
})

// 使用插件
app.use(pinia)
app.use(router)
app.use(Antd)

// 全局错误处理
app.config.errorHandler = (err, instance, info) => {
  console.error('全局错误:', err)
  console.error('错误信息:', info)
}

// 挂载应用
app.mount('#app')
