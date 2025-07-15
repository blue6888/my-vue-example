<template>
  <div ref="container" class="container"></div>
  <button @click="start" class="cursor-pointer text-center w-full mt-20">开始游戏</button>
  <button @click="changeRows(16)" class="cursor-pointer text-center w-full mt-20">改变行数</button>
  <button @click="changeLevel" class="cursor-pointer text-center w-full mt-20">改变难度</button>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Plinko } from '@/plinko'
const container = ref<HTMLDivElement | null>(null)
const plinko = ref()
interface RowConfig {
  pins: { rows: number; startY: number; gap: number; pinRadius: number }
  ballConfig: { radius: number; air: number }
}
const rowMap = new Map<number, RowConfig>([
  [
    8,
    {
      pins: { rows: 10, startY: -30, gap: 30, pinRadius: 4 },
      ballConfig: { radius: 6, air: 0.05 },
    },
  ],
  [
    16,
    { pins: { rows: 18, startY: -24, gap: 16, pinRadius: 2 }, ballConfig: { radius: 4, air: 0.2 } },
  ],
])
onMounted(async () => {
  if (container.value) {
    plinko.value = new Plinko(container.value)
    await plinko.value.init(360, 276, '#1e1e1e')
    await plinko.value.createPinsAndResultBoxes(rowMap.get(8)?.pins)
    plinko.value.setBallConfig(rowMap.get(8)?.ballConfig.radius, rowMap.get(8)?.ballConfig.air)
  }
})

function start() {
  plinko.value.createBall([
    'R',
    'L',
    'R',
    'R',
    'R',
    'L',
    'R',
    'L',
    'R',
    'L',
    'R',
    'L',
    'R',
    'L',
    'R',
    'L',
  ])
}
function changeLevel() {
  plinko.value.setLevel('middle')
}
async function changeRows(rows: number) {
  if (plinko.value) {
    plinko.value.setBallConfig(
      rowMap.get(rows)?.ballConfig.radius,
      rowMap.get(rows)?.ballConfig.air,
    )
    await plinko.value.createPinsAndResultBoxes(rowMap.get(rows)?.pins)
  }
}
</script>

<style scoped>
.container {
  width: 360px;
  height: 270px;
  margin: auto;
  border: 1px solid #444;
}
</style>
