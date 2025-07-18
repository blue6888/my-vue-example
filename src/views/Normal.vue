<template>
  <div class="container">
    <!-- 渲染期号及数字点 -->
    <div class="row" v-for="(item, rowIndex) in rows" :key="item.id">
      <span class="period">{{ item.id }}</span>
      <div class="digits">
        <div
          v-for="(digit, digitIndex) in 10"
          :key="digitIndex"
          class="dot"
          :class="{ active: item.activeIndex === digitIndex }"
          :ref="(el) => setDotRef(rowIndex, digitIndex, el)"
        >
          {{ digitIndex }}
        </div>
      </div>
    </div>

    <!-- SVG 用于连线 -->
    <svg class="svg-overlay">
      <line
        v-for="(line, i) in lines"
        :key="i"
        :x1="line.x1"
        :y1="line.y1"
        :x2="line.x2"
        :y2="line.y2"
        stroke="red"
        stroke-width="2"
      />
    </svg>
  </div>
  <div class="w-[375px]">
    <AppTableWithLines />
  </div>
</template>

<script setup lang="ts">
import AppTableLine from '@/components/AppTableLine.vue'
import AppTableWithLines from '@/components/AppTableWithLines.vue'
import { reactive, ref, onMounted, nextTick } from 'vue'

// 示例数据（你可以替换为你的真实数据）
const rows = reactive([
  { id: '2025071002004', activeIndex: 8 },
  { id: '2025071002003', activeIndex: 0 },
  { id: '2025071002002', activeIndex: 7 },
  { id: '2025071002001', activeIndex: 3 },
  { id: '2025071002000', activeIndex: 0 },
  { id: '2025071001999', activeIndex: 6 },
  { id: '2025071001998', activeIndex: 7 },
  { id: '2025071001997', activeIndex: 1 },
  { id: '2025071001996', activeIndex: 5 },
  { id: '2025071001995', activeIndex: 6 },
])

// 存储每个 dot 的 DOM 元素位置
const dotRefs = ref([]) // [ [dot0, dot1, ..., dot9], [dot0, ..., dot9], ... ]

const setDotRef = (row, col, el) => {
  console.log('🚀 ~ setDotRef ~ col:', col)
  console.log('🚀 ~ setDotRef ~ row:', row)
  if (!dotRefs.value[row]) dotRefs.value[row] = []
  dotRefs.value[row][col] = el
  console.log('🚀 ~ setDotRef ~ dotRefs.value[row][col]:', dotRefs.value)
}

const lines = ref([])

const updateLines = () => {
  lines.value = []

  for (let i = 0; i < rows.length - 1; i++) {
    const curRow = rows[i]
    const nextRow = rows[i + 1]

    const startEl = dotRefs.value[i]?.[curRow.activeIndex]
    const endEl = dotRefs.value[i + 1]?.[nextRow.activeIndex]

    if (startEl && endEl) {
      const startBox = startEl.getBoundingClientRect()
      const endBox = endEl.getBoundingClientRect()

      const svgBox = document.querySelector('.container')?.getBoundingClientRect()

      lines.value.push({
        x1: startBox.left + startBox.width / 2 - svgBox.left,
        y1: startBox.top + startBox.height / 2 - svgBox.top,
        x2: endBox.left + endBox.width / 2 - svgBox.left,
        y2: endBox.top + endBox.height / 2 - svgBox.top,
      })
    }
  }
}

onMounted(async () => {
  await nextTick()
  updateLines()
  // 监听窗口大小变化重绘线
  window.addEventListener('resize', updateLines)
})
</script>

<style scoped>
.container {
  position: relative;
  padding: 16px;
  width: fit-content;
}

.row {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.period {
  width: 130px;
  font-weight: bold;
}

.digits {
  display: flex;
  gap: 8px;
}

.dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #eee;
  text-align: center;
  line-height: 20px;
  font-size: 12px;
  position: relative;
}

.dot.active {
  background: red;
  color: white;
}

.svg-overlay {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  width: 100%;
  height: 100%;
}
</style>
