<template>
  <div class="container">
    <!-- 小球 -->
    <div ref="ball" class="ball"></div>

    <!-- 点阵 -->
    <div v-for="(row, rowIndex) in dots" :key="rowIndex">
      <div
        v-for="(dot, dotIndex) in row"
        :key="dotIndex"
        class="dot"
        :style="{ left: `${dot.x}px`, top: `${dot.y}px` }"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'

// === 配置 ===
const spacing = 50
const rowSpacing = 60
const centerX = 300
const startY = 80
const totalRows = 8
const path = ['R', 'L', 'R', 'R', 'L', 'R', 'L', 'R']

const dots = ref([])

function generateDots() {
  const result = []
  for (let row = 0; row < totalRows; row++) {
    const count = row + 1
    const offsetX = centerX - ((count - 1) * spacing) / 2
    const y = startY + row * rowSpacing

    const rowDots = []
    for (let i = 0; i < count; i++) {
      rowDots.push({ x: offsetX + i * spacing, y })
    }
    result.push(rowDots)
  }
  dots.value = result
}

const ball = ref()

onMounted(() => {
  generateDots()

  const tl = gsap.timeline()
  let currentRow = 0
  let currentCol = 0
  const startDot = dots.value[0][0]

  // 小球初始位置（顶点）
  tl.set(ball.value, {
    x: startDot.x,
    y: startDot.y - 40,
  })

  const baseDuration = 0.4

  for (let i = 0; i < path.length; i++) {
    const direction = path[i]
    currentRow += 1
    if (direction === 'R') currentCol += 1

    const nextDot = dots.value[currentRow]?.[currentCol]
    const prevDot = dots.value[currentRow - 1]?.[direction === 'R' ? currentCol - 1 : currentCol]

    if (!nextDot || !prevDot) break

    // 水平偏移（模拟斜向运动）
    const dx = nextDot.x - prevDot.x
    const dy = nextDot.y - prevDot.y

    // 模拟自由落体 + 弹性（轻微回弹）
    tl.to(ball.value, {
      x: `+=${dx}`,
      y: `+=${dy}`,
      duration: baseDuration + i * 0.05,
      ease: 'power2.in', // 模拟加速下落
    })

    tl.to(ball.value, {
      y: `-=${10}`, // 弹起一点点
      duration: 0.01,
      ease: 'power2.out',
    })

    tl.to(ball.value, {
      y: `+=${10}`, // 再回落
      duration: 0.01,
      ease: 'bounce.out',
    })
  }
})
</script>

<style scoped>
.container {
  position: relative;
  width: 600px;
  height: 600px;
  background: #f0f0f0;
  border: 1px solid #ccc;
}

.dot {
  position: absolute;
  width: 12px;
  height: 12px;
  background-color: #333;
  border-radius: 50%;
}

.ball {
  position: absolute;
  width: 20px;
  height: 20px;
  background-color: crimson;
  border-radius: 50%;
  z-index: 10;
}
</style>
