<script setup lang="ts">
import DialogLayout from './DialogLayout.vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const close = () => router.back() // 返回上一个路由（去掉 /pop）
function goNext() {
  router.push('third')
}
</script>

<template>
  <DialogLayout>
    <h2>弹窗内容</h2>
    <button @click="close">关闭</button>
    <button @click="goNext">去另一个弹窗</button>
  </DialogLayout>
</template>
