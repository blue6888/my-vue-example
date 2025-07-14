import { Application, Graphics, type TickerCallback } from 'pixi.js'
import * as Matter from 'matter-js'

export class Plinko {
  canvas: HTMLCanvasElement
  app: Application
  engine: Matter.Engine
  world: Matter.World
  runner: Matter.Runner
  width!: number
  height!: number
  tickerFn!: TickerCallback<unknown>
  path!: string[]
  fir!: string
  start!: number

  ballBody!: Matter.Body | null
  ballGfx!: Graphics | null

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
    this.engine.timing.timeScale = 1.5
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

    this.createPyramidPins({
      rows: 10,
      startY: 100,
      gapX: 20,
      gapY: 20,
      pinRadius: 4,
    })
    this.createGround()
    this.setupTicker()
    this.listenCollisions()
  }

  private createBall(route: string[]) {
    this.path = route
    const arrR = [400, 400 + 20]
    const arrL = [400, 400 - 20]
    this.fir = this.path[0]
    this.start = Math.floor(Math.random() * arrR.length)
    const positionX = this.fir === 'R' ? arrR[this.start] : arrL[this.start]

    this.ballBody = Matter.Bodies.circle(positionX, 0, 4, {
      label: 'ball',
      restitution: 0.05,
      friction: 0,
      frictionAir: 0.1,
    })
    Matter.Composite.add(this.world, this.ballBody)
    this.ballGfx = new Graphics().circle(0, 0, 4).stroke({ color: '#fff', width: 2 }).fill(0xff5555)
    this.ballGfx.position.set(this.ballBody.position.x, this.ballBody.position.y)
    this.app.stage.addChild(this.ballGfx)
    this.setupTicker()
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
  setPath(path: string[]) {
    this.path = path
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
  dealCollisions(target: Matter.Pair) {
    const { bodyA, bodyB } = target
    if (!this.ballBody) return
    const ball = bodyA.label === 'ball' ? bodyA : bodyB.label === 'ball' ? bodyB : null
    const row = bodyA.label.startsWith('row-')
      ? bodyA
      : bodyB.label.startsWith('row-')
        ? bodyB
        : null
    const curRow = row ? parseInt(row.label.split('-')[1], 10) : null
    if (!curRow) return
    if (!ball) return
    const nextDirection = this.path[curRow - 1] || null
    if (this.fir === 'R') {
      if (this.start === 0 && row && row.label === 'row-1') {
        this.addXPower(ball, 1)
      }
      if (this.start === 1 && row && row.label === 'row-1') {
        this.addXPower(ball, -1)
      }
    }
    if (this.fir === 'L') {
      if (this.start === 0 && row && row.label === 'row-1') {
        this.addXPower(ball, -1)
      }
      if (this.start === 1 && row && row.label === 'row-1') {
        this.addXPower(ball, 1)
      }
    }
    if (curRow !== 1 && nextDirection === 'L') {
      this.addXPower(ball, -1)
    }
    if (curRow !== 1 && nextDirection === 'R') {
      this.addXPower(ball, 1)
    }
  }
  addXPower(target: Matter.Body, x: number) {
    Matter.Body.setVelocity(target, {
      x: x,
      y: 0, // 向上弹起
    })
  }
  listenCollisions() {
    Matter.Events.on(this.engine, 'collisionStart', (event) => {
      for (const pair of event.pairs) {
        this.dealCollisions(pair)
      }
    })
  }
}
