<script setup lang="ts">
import * as Matter from 'matter-js'
import { onMounted, ref } from 'vue'
const container = ref<HTMLDivElement | null>(null)

onMounted(() => {
  if (container.value) {
    const engine = Matter.Engine.create()
    const world = engine.world
    const runner = Matter.Runner.create()

    // Create a simple box
    const box = Matter.Bodies.circle(400, 200, 10, {
      label: 'circle',
      restitution: 0.8,
      friction: 0,
      render: {
        fillStyle: '#f39c12',
      },
    })
    Matter.World.add(world, [box])

    // Create ground
    const ground = Matter.Bodies.rectangle(400, 600, 810, 60, { isStatic: true, label: 'ground' })
    Matter.World.add(world, [ground])

    // Run the engine
    Matter.Runner.run(runner, engine)

    // Render the scene
    const render = Matter.Render.create({
      element: container.value,
      engine: engine,
      options: {
        width: 800,
        height: 600,
        background: '#1e1e1e',
        wireframes: false,
      },
    })
    Matter.Render.run(render)

    Matter.Events.on(engine, 'collisionStart', (event) => {
      event.pairs.forEach((pair) => {
        const { bodyA, bodyB } = pair
        const isBall = bodyA.label === 'circle' || bodyB.label === 'circle'
        const isGround = bodyA.label === 'ground' || bodyB.label === 'ground'
        if (isBall && isGround) {
          console.log('✅ 碰撞发生，施加向右的力')

          const ballBody = bodyA.label === 'circle' ? bodyA : bodyB

          Matter.Body.setVelocity(ballBody, {
            x: -0.3, // ➜ 明显的右移速度
            y: ballBody.velocity.y,
          })
        }
      })
    })
  }
})
</script>
<template><div ref="container">11</div></template>
<style scoped>
.container {
  width: 800px;
  height: 600px;
  margin: auto;
  border: 1px solid #444;
}
</style>
