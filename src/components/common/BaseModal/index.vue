<script setup lang="ts">
import { ref, watch } from 'vue'
import { Modal, Form, message } from 'ant-design-vue'
import type { FormInstance } from 'ant-design-vue'

interface Props {
  visible: boolean
  title?: string
  width?: number | string
  loading?: boolean
  confirmText?: string
  cancelText?: string
  showFooter?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '编辑',
  width: 600,
  loading: false,
  confirmText: '确定',
  cancelText: '取消',
  showFooter: true
})

const emit = defineEmits<{
  (e: 'update:visible', visible: boolean): void
  (e: 'ok'): void
  (e: 'cancel'): void
}>()

const formRef = ref<FormInstance>()

function handleOk() {
  emit('ok')
}

function handleCancel() {
  emit('update:visible', false)
  emit('cancel')
}

// 暴露表单引用和验证方法
async function validate() {
  if (formRef.value) {
    return formRef.value.validate()
  }
  return Promise.resolve()
}

function resetFields() {
  formRef.value?.resetFields()
}

function setFieldsValue(values: Record<string, any>) {
  formRef.value?.setFieldsValue(values)
}

defineExpose({
  formRef,
  validate,
  resetFields,
  setFieldsValue
})
</script>

<template>
  <Modal
    :open="visible"
    :title="title"
    :width="width"
    :confirm-loading="loading"
    :ok-text="confirmText"
    :cancel-text="cancelText"
    :footer="showFooter ? undefined : null"
    destroy-on-close
    @ok="handleOk"
    @cancel="handleCancel"
  >
    <slot :form-ref="formRef" />
  </Modal>
</template>
