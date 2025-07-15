<template>
  <div ref="container" class="container"></div>
  <button @click="start" class="cursor-pointer text-center w-full mt-20">开始游戏</button>
  <select
    @change="changeRows(Number($event.target.value))"
    class="cursor-pointer text-center w-full mt-20"
  >
    <option v-for="n in 9" :key="n" :value="n + 7">
      {{ n + 7 }}
    </option>
  </select>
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
      pins: { rows: 10, startY: 30, gap: 30, pinRadius: 4 },
      ballConfig: { radius: 8, air: 0.1 },
    },
  ],
  [
    9,
    {
      pins: { rows: 11, startY: 27, gap: 27, pinRadius: 4 },
      ballConfig: { radius: 6, air: 0.1 },
    },
  ],
  [
    10,
    {
      pins: { rows: 12, startY: 24, gap: 24, pinRadius: 4 },
      ballConfig: { radius: 6, air: 0.125 },
    },
  ],
  [
    11,
    {
      pins: { rows: 13, startY: 22, gap: 22, pinRadius: 3 },
      ballConfig: { radius: 5, air: 0.12 },
    },
  ],
  [
    12,
    {
      pins: { rows: 14, startY: 20, gap: 20, pinRadius: 3 },
      ballConfig: { radius: 5, air: 0.12 },
    },
  ],
  [
    13,
    {
      pins: { rows: 15, startY: 19, gap: 19, pinRadius: 3 },
      ballConfig: { radius: 5, air: 0.12 },
    },
  ],
  [
    14,
    {
      pins: { rows: 16, startY: 17.8, gap: 17.8, pinRadius: 3 },
      ballConfig: { radius: 5, air: 0.125 },
    },
  ],
  [
    15,
    {
      pins: { rows: 17, startY: 16.6, gap: 16.6, pinRadius: 2 },
      ballConfig: { radius: 4, air: 0.13 },
    },
  ],
  [
    16,
    {
      pins: { rows: 18, startY: 15.6, gap: 15.6, pinRadius: 2 },
      ballConfig: { radius: 4, air: 0.145 },
    },
  ],
])
onMounted(async () => {
  const curRow = rowMap.get(8)
  if (container.value) {
    plinko.value = new Plinko(container.value)
    await plinko.value.init(360, 276, '#1e1e1e')
    await plinko.value.createPinsAndResultBoxes(curRow?.pins)
    plinko.value.setBallConfig(curRow?.ballConfig.radius, curRow?.ballConfig.air)
  }
})

function start() {
  plinko.value.createBall([
    'R',
    'R',
    'R',
    'L',
    'R',
    'L',
    'L',
    'R',
    'R',
    'R',
    'L',
    'R',
    'R',
    'R',
    'R',
    'R',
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
