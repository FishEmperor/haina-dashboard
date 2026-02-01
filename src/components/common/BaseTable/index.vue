<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { Table, Space, Button, Popconfirm, Tooltip, Input, Form } from 'ant-design-vue'
import type { TableProps, TablePaginationConfig } from 'ant-design-vue'
import type { ColumnType, SorterResult, FilterValue } from 'ant-design-vue/es/table/interface'
import { SearchOutlined, ReloadOutlined, ColumnHeightOutlined, SettingOutlined } from '@ant-design/icons-vue'
import { debounce } from 'lodash-es'

interface Props {
  columns: ColumnType[]
  dataSource: any[]
  loading?: boolean
  rowKey?: string | ((record: any) => string)
  pagination?: TablePaginationConfig | false
  showSearch?: boolean
  searchPlaceholder?: string
  showToolbar?: boolean
  showRefresh?: boolean
  showDensity?: boolean
  showColumnSetting?: boolean
  scroll?: { x?: number | string; y?: number | string }
  rowSelection?: TableProps['rowSelection']
  size?: 'small' | 'middle' | 'large'
  bordered?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  rowKey: 'id',
  showSearch: true,
  searchPlaceholder: '请输入关键词搜索',
  showToolbar: true,
  showRefresh: true,
  showDensity: true,
  showColumnSetting: false,
  size: 'middle',
  bordered: false
})

const emit = defineEmits<{
  (e: 'search', keyword: string): void
  (e: 'refresh'): void
  (e: 'change', pagination: TablePaginationConfig, filters: Record<string, FilterValue | null>, sorter: SorterResult<any> | SorterResult<any>[]): void
}>()

const searchKeyword = ref('')
const tableSize = ref<'small' | 'middle' | 'large'>(props.size)
const selectedRowKeys = ref<(string | number)[]>([])

const densityOptions = [
  { label: '默认', value: 'middle' },
  { label: '紧凑', value: 'small' },
  { label: '宽松', value: 'large' }
]

// 处理搜索
const handleSearch = debounce(() => {
  emit('search', searchKeyword.value)
}, 300)

// 处理刷新
function handleRefresh() {
  emit('refresh')
}

// 处理表格变化
function handleTableChange(
  pagination: TablePaginationConfig,
  filters: Record<string, FilterValue | null>,
  sorter: SorterResult<any> | SorterResult<any>[]
) {
  emit('change', pagination, filters, sorter)
}

// 处理行选择
const rowSelectionConfig = computed(() => {
  if (!props.rowSelection) return undefined
  return {
    ...props.rowSelection,
    selectedRowKeys: selectedRowKeys.value,
    onChange: (keys: (string | number)[], rows: any[]) => {
      selectedRowKeys.value = keys
      props.rowSelection?.onChange?.(keys, rows, { type: 'all' })
    }
  }
})

// 默认分页配置
const defaultPagination = computed(() => {
  if (props.pagination === false) return false
  return {
    showSizeChanger: true,
    showQuickJumper: true,
    showTotal: (total: number) => `共 ${total} 条记录`,
    pageSizeOptions: ['10', '20', '50', '100'],
    ...props.pagination
  }
})

watch(
  () => props.size,
  (val) => {
    tableSize.value = val
  }
)
</script>

<template>
  <div class="base-table">
    <!-- 工具栏 -->
    <div v-if="showToolbar" class="table-toolbar">
      <div class="toolbar-left">
        <slot name="toolbar-left">
          <Input
            v-if="showSearch"
            v-model:value="searchKeyword"
            :placeholder="searchPlaceholder"
            style="width: 240px"
            allow-clear
            @input="handleSearch"
          >
            <template #prefix>
              <SearchOutlined />
            </template>
          </Input>
        </slot>
      </div>
      <div class="toolbar-right">
        <slot name="toolbar-right" />
        <Space>
          <Tooltip v-if="showRefresh" title="刷新">
            <Button @click="handleRefresh">
              <template #icon><ReloadOutlined /></template>
            </Button>
          </Tooltip>
          <a-dropdown v-if="showDensity" :trigger="['click']">
            <Tooltip title="密度">
              <Button>
                <template #icon><ColumnHeightOutlined /></template>
              </Button>
            </Tooltip>
            <template #overlay>
              <a-menu @click="({ key }: { key: string }) => tableSize = key as any">
                <a-menu-item
                  v-for="item in densityOptions"
                  :key="item.value"
                  :class="{ active: tableSize === item.value }"
                >
                  {{ item.label }}
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
          <Tooltip v-if="showColumnSetting" title="列设置">
            <Button>
              <template #icon><SettingOutlined /></template>
            </Button>
          </Tooltip>
        </Space>
      </div>
    </div>

    <!-- 表格 -->
    <Table
      :columns="columns"
      :data-source="dataSource"
      :loading="loading"
      :row-key="rowKey"
      :pagination="defaultPagination"
      :scroll="scroll"
      :row-selection="rowSelectionConfig"
      :size="tableSize"
      :bordered="bordered"
      @change="handleTableChange"
    >
      <template v-for="(_, name) in $slots" #[name]="scope">
        <slot :name="name" v-bind="scope" />
      </template>
    </Table>
  </div>
</template>

<style lang="less" scoped>
.base-table {
  .table-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 12px;

    .toolbar-left,
    .toolbar-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  :deep(.ant-table) {
    .ant-table-thead > tr > th {
      background: @color-bg-secondary;
      font-weight: 600;
    }
  }
}
</style>
