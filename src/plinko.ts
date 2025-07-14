import { Application, Graphics, type TickerCallback } from 'pixi.js'
import * as Matter from 'matter-js'
type BallParams = {
  path: string[]
  start: number
  fir: string
}
type Pins = {
  rows: number
  startY: number
  gapX: number
  gapY: number
  pinRadius: number
}
export class Plinko {
  id = 1
  canvas: HTMLCanvasElement
  app: Application
  engine: Matter.Engine
  world: Matter.World
  runner: Matter.Runner
  width!: number
  height!: number
  tickerFn!: TickerCallback<unknown>
  ballParamsMap: Map<number, BallParams> = new Map()
  pinParams: Pins = {} as Pins
  nonCollideGroup = Matter.Body.nextGroup(true)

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
    this.engine.timing.timeScale = 2
  }

  async init(w: number, h: number, bg: string) {
    this.width = w
    this.height = h

    await this.app.init({
      canvas: this.canvas,
      width: w,
      height: h,
      background: bg,
      /** todo what's mean */
      antialias: true,
    })
    Matter.Runner.run(this.runner, this.engine)
    this.createGround()
    this.listenCollisions()
  }

  createBall(path: string[]) {
    const mid = this.width / 2
    const arrR = [mid, mid + this.pinParams.gapX]
    const arrL = [mid, mid - this.pinParams.gapX]
    const fir = path[0]
    const start = Math.floor(Math.random() * 2)
    const x = fir === 'R' ? arrR[start] : arrL[start]

    const ballBody = Matter.Bodies.circle(x, 0, 4, {
      id: this.id++,
      label: 'ball',
      mass: 1,
      restitution: 0,
      friction: 0,
      frictionAir: 0.05,
      collisionFilter: {
        group: this.nonCollideGroup,
      },
    })

    const ballGfx = new Graphics()
      .circle(0, 0, 6)
      .stroke({ color: '#fff', width: 2 })
      .fill(0xff5555)
    ballGfx.position.set(ballBody.position.x, ballBody.position.y)

    Matter.Composite.add(this.world, ballBody)
    this.app.stage.addChild(ballGfx)
    // 更新视图
    const tickerFn = () => {
      ballGfx.position.set(ballBody.position.x, ballBody.position.y)
      ballGfx.rotation = ballBody.angle
      if (ballBody.position.y > this.height - 60) {
        Matter.Composite.remove(this.world, ballBody)
        ballGfx.destroy()
        this.app.ticker.remove(tickerFn)
        this.ballParamsMap.delete(ballBody.id)
      }
    }
    this.app.ticker.add(tickerFn)

    const params: BallParams = {
      path,
      start,
      fir,
    }
    this.ballParamsMap.set(ballBody.id, params)
  }

  createPyramidPins(pins: Pins) {
    this.pinParams = pins
    const { rows, startY, gapX, gapY, pinRadius } = pins
    for (let row = 2; row < rows; row++) {
      const count = row + 1
      const totalWidth = (count - 1) * gapX
      const startX = this.width / 2 - totalWidth / 2

      for (let i = 0; i < count; i++) {
        const x = startX + i * gapX
        const y = startY + row * gapY

        const body = Matter.Bodies.circle(x, y, pinRadius, {
          isStatic: true,
          label: `row-${row - 1}-${i}`,
        })
        const gfx = new Graphics().circle(0, 0, pinRadius).fill(0xffffff)
        gfx.x = x
        gfx.y = y
        Matter.Composite.add(this.world, body)
        this.app.stage.addChild(gfx)
      }
    }
  }

  private dealCollisions(target: Matter.Pair) {
    const { bodyA, bodyB } = target

    const ball = bodyA.label === 'ball' ? bodyA : bodyB.label === 'ball' ? bodyB : null
    const rowLabel = bodyA.label.startsWith('row-')
      ? bodyA.label
      : bodyB.label.startsWith('row-')
        ? bodyB.label
        : null
    const pin = bodyA.label.startsWith('row-')
      ? bodyA
      : bodyB.label.startsWith('row-')
        ? bodyB
        : null
    if (pin) this.pinAnimal(pin)
    if (!ball || !rowLabel) return

    const ballId = ball.id
    const curRow = parseInt(rowLabel.split('-')[1], 10)
    const params = this.ballParamsMap.get(ballId)
    if (!params) return

    const { path, start, fir } = params
    if (!path || !fir || isNaN(curRow)) return

    if (curRow === 1) {
      const direction = fir === 'R' ? (start === 0 ? 1 : -1) : start === 0 ? -1 : 1
      this.addXPower(ball, direction)
      return
    }

    const next = path[curRow - 1]
    if (next === 'R') {
      this.addXPower(ball, 1.2)
    } else if (next === 'L') {
      this.addXPower(ball, -1.2)
    }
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

  private addXPower(target: Matter.Body, x: number) {
    Matter.Body.setVelocity(target, {
      x: x,
      y: 0,
    })
  }
  listenCollisions() {
    Matter.Events.on(this.engine, 'collisionStart', (event) => {
      for (const pair of event.pairs) {
        this.dealCollisions(pair)
      }
    })
  }
  pinAnimal(body: Matter.Body) {
    const graphics = new Graphics()
    graphics.position.set(body.position.x, body.position.y)
    this.app.stage.addChild(graphics)

    const rMin = 0
    const rMax = 10
    const duration = 400 // 动画持续时间（毫秒）
    const startTime = performance.now()
    console.log('🚀 ~ Plinko ~ pinAnimal ~ startTime:', startTime)

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)

      const r = rMin + (rMax - rMin) * progress
      const alpha = 0.9 * (1 - progress)

      graphics.clear()
      const circleRadius = body.circleRadius ?? 8
      graphics.circle(0, 0, circleRadius * 1.8 + r).fill({ color: 0xffffff, alpha })

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        graphics.destroy()
      }
    }

    requestAnimationFrame(animate)
  }
}
