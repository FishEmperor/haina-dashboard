<script setup lang="ts">
import { ref, computed } from 'vue'
import { Row, Col, Select, DatePicker, Space, Button } from 'ant-design-vue'
import { ReloadOutlined } from '@ant-design/icons-vue'
import { useAppStore } from '@/stores/modules/app'
import type { GlobalFilter } from '@/stores/modules/app'
import dayjs from 'dayjs'

interface Props {
  showRegion?: boolean
  showSchool?: boolean
  showGradeLevel?: boolean
  showSubject?: boolean
  showDateRange?: boolean
  showYearQuarter?: boolean
  showReset?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showRegion: true,
  showSchool: true,
  showGradeLevel: false,
  showSubject: false,
  showDateRange: false,
  showYearQuarter: true,
  showReset: true
})

const emit = defineEmits<{
  (e: 'change', filter: GlobalFilter): void
  (e: 'reset'): void
}>()

const appStore = useAppStore()
const { RangePicker } = DatePicker

const localFilter = ref<GlobalFilter>({ ...appStore.globalFilter })

// 年份选项
const yearOptions = computed(() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let i = currentYear; i >= currentYear - 5; i--) {
    years.push({ label: `${i}年`, value: i })
  }
  return years
})

// 季度选项
const quarterOptions = [
  { label: 'Q1 (1-3月)', value: 1 },
  { label: 'Q2 (4-6月)', value: 2 },
  { label: 'Q3 (7-9月)', value: 3 },
  { label: 'Q4 (10-12月)', value: 4 }
]

// 监听区域变化，加载对应学校
function handleRegionChange(value: string) {
  localFilter.value.regionId = value
  localFilter.value.schoolId = undefined
  appStore.loadSchoolList(value)
  handleFilterChange()
}

// 处理筛选变化
function handleFilterChange() {
  appStore.setGlobalFilter(localFilter.value)
  emit('change', localFilter.value)
}

// 处理日期范围变化
function handleDateRangeChange(dates: [dayjs.Dayjs, dayjs.Dayjs] | null) {
  if (dates) {
    localFilter.value.dateRange = [
      dates[0].format('YYYY-MM-DD'),
      dates[1].format('YYYY-MM-DD')
    ]
  } else {
    localFilter.value.dateRange = undefined
  }
  handleFilterChange()
}

// 重置筛选
function handleReset() {
  appStore.resetGlobalFilter()
  localFilter.value = { ...appStore.globalFilter }
  emit('reset')
}
</script>

<template>
  <div class="global-filter">
    <Row :gutter="[16, 12]" align="middle">
      <!-- 年份 -->
      <Col v-if="showYearQuarter">
        <Select
          v-model:value="localFilter.year"
          :options="yearOptions"
          style="width: 100px"
          placeholder="年份"
          @change="handleFilterChange"
        />
      </Col>

      <!-- 季度 -->
      <Col v-if="showYearQuarter">
        <Select
          v-model:value="localFilter.quarter"
          :options="quarterOptions"
          style="width: 120px"
          placeholder="季度"
          allow-clear
          @change="handleFilterChange"
        />
      </Col>

      <!-- 区域 -->
      <Col v-if="showRegion">
        <Select
          v-model:value="localFilter.regionId"
          :options="appStore.regionList.map(r => ({ label: r.name, value: r.id }))"
          style="width: 140px"
          placeholder="选择区域"
          allow-clear
          @change="handleRegionChange"
        />
      </Col>

      <!-- 学校 -->
      <Col v-if="showSchool">
        <Select
          v-model:value="localFilter.schoolId"
          :options="appStore.filteredSchoolList.map(s => ({ label: s.name, value: s.id }))"
          style="width: 180px"
          placeholder="选择学校"
          allow-clear
          show-search
          :filter-option="(input: string, option: any) => option.label.toLowerCase().includes(input.toLowerCase())"
          @change="handleFilterChange"
        />
      </Col>

      <!-- 学段 -->
      <Col v-if="showGradeLevel">
        <Select
          v-model:value="localFilter.gradeLevel"
          :options="appStore.gradeLevelList"
          style="width: 100px"
          placeholder="学段"
          allow-clear
          @change="handleFilterChange"
        />
      </Col>

      <!-- 学科 -->
      <Col v-if="showSubject">
        <Select
          v-model:value="localFilter.subject"
          :options="appStore.subjectList"
          style="width: 100px"
          placeholder="学科"
          allow-clear
          @change="handleFilterChange"
        />
      </Col>

      <!-- 日期范围 -->
      <Col v-if="showDateRange">
        <RangePicker
          :value="localFilter.dateRange ? [dayjs(localFilter.dateRange[0]), dayjs(localFilter.dateRange[1])] : null"
          style="width: 240px"
          @change="handleDateRangeChange"
        />
      </Col>

      <!-- 重置按钮 -->
      <Col v-if="showReset">
        <Button @click="handleReset">
          <template #icon><ReloadOutlined /></template>
          重置
        </Button>
      </Col>

      <!-- 额外内容插槽 -->
      <Col>
        <slot />
      </Col>
    </Row>
  </div>
</template>

<style lang="less" scoped>
.global-filter {
  padding: 16px;
  background: #fff;
  border-radius: @radius-lg;
  margin-bottom: 16px;
  box-shadow: @shadow-sm;
}
</style>
