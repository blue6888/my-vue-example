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

function addRect() {
  const bg = id == 1 ? '#fac100' : 0xfaa00c
  const newBox = new Container()
  newBox.position.set(0, -boxHeight) // 初始位置在上方
  const rect = new Graphics()
    .roundRect(0, 0, boxWidth, boxHeight, 0)
    .fill(bg)
    .stroke({ width: 1, color: 'black' })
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

  // ✅ 新 box 入场动画（从上滑入）
  new Tween(newBox.position, tweenGroup).to({ y: 0 }, 200).start()

  recordArr.forEach((b, index) => {
    const targetY = index * boxHeight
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
