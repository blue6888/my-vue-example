<template>
  <div ref="container" class="container"></div>
  <button @click="start" class="cursor-pointer text-center w-full mt-20">开始游戏</button>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Plinko } from '@/plinko'
const container = ref<HTMLDivElement | null>(null)
const plinko = ref()

onMounted(async () => {
  if (container.value) {
    plinko.value = new Plinko(container.value)
    await plinko.value.init(800, 600, '#1e1e1e')
  }
})

function start() {
  plinko.value.createBall(['L', 'R', 'L', 'L', 'R', 'R', 'L', 'R'])
}
</script>

<style scoped>
.container {
  width: 800px;
  height: 600px;
  margin: auto;
  border: 1px solid #444;
}
</style>
