<script setup lang="ts">
import { Tween, Group } from '@tweenjs/tween.js'
import { Application, BitmapText, Container, Graphics, Ticker } from 'pixi.js'
import { onMounted, ref } from 'vue'

const container = ref<HTMLElement>()
const app: Application = new Application()
const tweenGroup = new Group()

// 记录 box 数组
const recordArr: Container[] = []
const maxCount = 4
const boxWidth = 30
const boxHeight = 30
let id = 1

// 固定区域（容器）
const stackBox = new Container()
stackBox.position.set(340, 160)
app.stage.addChild(stackBox)

function createRoundedRect(index: number): Graphics {
  const bg = id == 1 ? '#fac100' : 0xfaa00c

  const corners = [
    { x: 0, y: boxHeight, radius: 0 },
    { x: boxWidth, y: boxHeight, radius: 0 },
    { x: boxWidth, y: 0, radius: 0 },
    { x: 0, y: 0, radius: 0 },
  ]

  if (index === 0) {
    corners[2].radius = 4
    corners[3].radius = 4
  } else if (index === maxCount - 1) {
    corners[0].radius = 4
    corners[1].radius = 4
  }

  return new Graphics({ label: String(id) })
    .roundShape(corners, 10)
    .fill({ color: bg })
    .stroke({ width: 1, color: 0x000000 })
}

function addRect() {
  const newBox = new Container()
  newBox.position.set(0, -boxHeight) // 初始位置在上方
  const rect = createRoundedRect(id - 1)
  const text = new BitmapText({
    text: id,
    style: {
      fontSize: 12,
      fill: 0xffffff,
    },
    anchor: 0.5,
  })
  text.position.x = 15
  text.position.y = 15

  newBox.addChild(rect)
  newBox.addChild(text)
  id++
  // 添加新 box 到 container 顶部
  stackBox.addChild(newBox)
  recordArr.unshift(newBox)

  recordArr.forEach((b, index) => {
    const targetY = index * boxHeight
    const curContainer = recordArr[index]
    const removed = curContainer.removeChild(curContainer.children[0])
    removed.destroy()
    recordArr[index].addChild(createRoundedRect(index))
    recordArr[index].children.reverse()
    new Tween(b.position, tweenGroup).to({ y: targetY }, 200).start()
  })

  if (recordArr.length > maxCount) {
    const removed = recordArr.pop()
    new Tween(removed!.position, tweenGroup)
      .to({ alpha: 0 }, 150)
      .onComplete(() => {
        app.ticker.remove(moveTween)
        stackBox.removeChild(removed!)
        removed?.destroy()
      })
      .start()
  }
  const moveTween = (ticker: Ticker) => {
    tweenGroup.update(ticker.lastTime)
  }
  app.ticker.add(moveTween)
}
onMounted(() => {
  if (!container.value) return

  const canvas = document.createElement('canvas')
  globalThis.__PIXI_APP__ = app
  canvas.style.width = '400px'
  canvas.style.height = '400px'

  app.init({
    canvas: canvas,
    width: 400,
    height: 400,
    backgroundColor: '#000',
    resolution: window.devicePixelRatio,
  })

  container.value.appendChild(canvas as HTMLCanvasElement)
})
</script>
<template>
  <div ref="container" class="container"></div>
  <button @click="addRect">添加盒子</button>
</template>
<style scoped>
.container {
  width: 400px;
  height: 400px;
  border: 1px solid black;
}
</style>
