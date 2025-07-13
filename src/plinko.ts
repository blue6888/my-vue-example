import { Application, Graphics, type TickerCallback } from 'pixi.js'
import * as Matter from 'matter-js'

const path = ['R', 'L', 'R', 'R', 'L', 'R', 'L', 'R']

export class Plinko {
  canvas: HTMLCanvasElement
  app: Application
  engine: Matter.Engine
  world: Matter.World
  runner: Matter.Runner
  width!: number
  height!: number
  ballBody!: Matter.Body | null
  ballGfx!: Graphics | null
  tickerFn!: TickerCallback<unknown>

  constructor(container: HTMLDivElement) {
    this.canvas = document.createElement('canvas')
    container.appendChild(this.canvas)
    this.app = new Application()
    // matter
    this.engine = Matter.Engine.create()
    this.world = this.engine.world
    this.runner = Matter.Runner.create()
    this.engine.positionIterations = 10
    this.engine.velocityIterations = 10
    this.engine.timing.timeScale = 1
  }

  async init(w: number, h: number, bg: string) {
    this.width = w
    this.height = h

    await this.app.init({
      view: this.canvas,
      width: w,
      height: h,
      background: bg,
      /** todo what's mean */
      antialias: true,
    })
    Matter.Runner.run(this.runner, this.engine)

    this.createBall()
    this.createPyramidPins({ rows: path.length + 2, startY: 100, gapX: 25, gapY: 25, pinRadius: 4 })
    this.createGround()
    this.setupTicker()
    this.listenCollisions()
  }

  private createBall() {
    this.ballBody = Matter.Bodies.circle(400, 0, 4, {
      label: 'ball',
      restitution: 0,
      friction: 0,
      frictionAir: 0,
    })
    Matter.Composite.add(this.world, this.ballBody)
    this.ballGfx = new Graphics().circle(0, 0, 4).stroke({ color: '#fff', width: 2 }).fill(0xff5555)
    this.ballGfx.position.set(this.ballBody.position.x, this.ballBody.position.y)
    this.app.stage.addChild(this.ballGfx)
  }

  private createGround() {
    const groundBody = Matter.Bodies.rectangle(400, 580, 800, 40, {
      label: 'ground',
      isStatic: true,
    })
    Matter.Composite.add(this.world, groundBody)
    const groundGfx = new Graphics().rect(-400, -20, 800, 40).fill(0x000000)
    groundGfx.position.set(groundBody.position.x, groundBody.position.y)
    this.app.stage.addChild(groundGfx)
  }
  createPyramidPins({ rows = 5, startY = 100, gapX = 40, gapY = 40, pinRadius = 4 }) {
    for (let row = 2; row < rows; row++) {
      const count = row + 1
      const totalWidth = (count - 1) * gapX
      const startX = 400 - totalWidth / 2

      for (let i = 0; i < count; i++) {
        const x = startX + i * gapX
        const y = startY + row * gapY

        const body = Matter.Bodies.circle(x, y, pinRadius, {
          isStatic: true,
          label: `row-${row - 1}`,
        })
        const gfx = new Graphics().circle(0, 0, pinRadius).fill(0xffffff)
        gfx.x = x
        gfx.y = y
        Matter.Composite.add(this.world, body)
        this.app.stage.addChild(gfx)
      }
    }
  }
  restart() {
    if (this.ballGfx) return
    this.createBall()
    this.setupTicker()
  }

  private setupTicker() {
    this.tickerFn = () => {
      if (this.ballBody && this.ballGfx) {
        this.ballGfx.position.set(this.ballBody.position.x, this.ballBody.position.y)
        this.ballGfx.rotation = this.ballBody.angle

        if (this.ballBody.position.y > this.height - 60) {
          Matter.Composite.remove(this.world, this.ballBody)
          this.ballGfx.destroy()
          this.app.ticker.remove(this.tickerFn)
          this.ballGfx = null
          this.ballBody = null
        }
      }
    }
    this.app.ticker.add(this.tickerFn)
  }
  listenCollisions() {
    Matter.Events.on(this.engine, 'collisionStart', (event) => {
      for (const pair of event.pairs) {
        const { bodyA, bodyB } = pair
        const bodies = [bodyA, bodyB]

        if (!this.ballBody) return

        // 检查是否是小球和地面碰撞
        const isBall = bodies.includes(this.ballBody)

        if (isBall) {
          const dire = path[bodyB.label] == 'R' ? 1 : -0.1
          Matter.Body.setVelocity(bodyA, {
            x: dire,
            y: bodyA.velocity.y,
          })
          // 示例：让小球变色
          if (this.ballGfx) {
            this.ballGfx.tint = 0x00ffff
          }

          // 你可以添加其他逻辑，比如销毁、弹窗、分数等等
        }
      }
    })
  }
}
