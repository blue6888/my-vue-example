<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { rowMap } from '@/plinkoFun'
import { Plinko } from '@/plinko'

const container = ref<HTMLDivElement | null>(null)
let plinko: Plinko
const risk = ref('low')
const line = ref('8')
const isShow = ref(false)
const probability = ref('0')

function setShow(value: boolean, pro?: string) {
  isShow.value = value
  probability.value = pro || '0'
}

async function start() {
  plinko.createBall([])
  plinko.setGameRes('7')
}
function changeLevel() {
  risk.value = 'middle'
  plinko.setLevel('middle')
}
async function changeRows(rows: number) {
  line.value = String(rows)
  if (plinko) {
    const config = rowMap.get(rows)
    plinko.setBallConfig(config?.ballConfig.radius ?? 0, config?.ballConfig.air ?? 0)
    const pinsConfig = rowMap.get(rows)?.pins ?? { rows: 10, startY: 30, gap: 30, pinRadius: 4 }
    await plinko.createPinsAndResultBoxes(pinsConfig)
  }
}
onMounted(async () => {
  const curRow = rowMap.get(8)
  if (container.value) {
    plinko = new Plinko(container.value)
    await plinko.init(360, 276, '#1e1e1e')
    await plinko.createPinsAndResultBoxes(
      curRow?.pins ?? { rows: 10, startY: 30, gap: 30, pinRadius: 4 },
    )
    plinko.setBallConfig(curRow?.ballConfig.radius as number, curRow?.ballConfig.air as number)
  }
  plinko.setPopCb(setShow)
})
</script>

<template>
  <div class="relative">
    <div class="relative">
      <div ref="container" class="container" />
      <div
        v-if="isShow"
        class="plinko-pop pointer-events-none absolute bottom-[8.5%] left-[50%] w-[300px] flex rounded bg-white p-[12px] -translate-x-[50%]"
      >
        <div class="mr-auto w-[128px]">
          <h1 class="flex"><span class="mr-auto">获胜利润</span><span>$0.00</span></h1>
          <h2 class="text-white w-full flex rounded bg-black p-[6px]">
            <span class="mr-auto">money</span><span>icon</span>
          </h2>
        </div>
        <div class="w-[128px]">
          <h1><span>胜算</span></h1>
          <h2 class="text-white w-full flex rounded bg-black p-[6px]">
            <span class="mr-auto">{{ probability }}</span
            ><span>%</span>
          </h2>
        </div>
      </div>
    </div>
    <button class="mt-20 w-full cursor-pointer text-center" @click="start">开始游戏</button>
    <select
      class="mt-20 w-full cursor-pointer text-center"
      @change="
        changeRows(
          $event.target && 'value' in $event.target
            ? Number(($event.target as HTMLSelectElement).value)
            : 8,
        )
      "
    >
      <option v-for="n in 9" :key="n" :value="n + 7">
        {{ n + 7 }}
      </option>
    </select>
    <button class="mt-20 w-full cursor-pointer text-center" @click="changeLevel">改变难度</button>
  </div>
</template>

<style scoped>
.container {
  width: 360px;
  height: 270px;
  margin: auto;
  border: 1px solid #444;
}
</style>
