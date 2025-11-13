class Man{
  queues = []
  constructor(){
    setTimeout(()=>{
      this.run()
    })
  }
  run(){
    const _run = async ()=>{
      for(const fn of this.queues){
        await fn()
      }
    }
    _run()
    return this
  }
  do(msg){
    this.queues.push(()=>{console.log(msg)})
    return this
  }
  sleep(time){
    this.queues.push(async ()=>{
     return  new Promise(resolve => setTimeout(resolve, time))
    })
    return this
  }
  firstSleep(time){
    this.queues.unshift(async ()=>{
     return  new Promise(resolve => setTimeout(resolve, time))
    })
  }
}
const man = new Man()
man.do('1').sleep(2000).do('2').sleep(2000).do('3').firstSleep(2000)

//这样是可以自动执行的，但是如果想import 再链式调用，就不行，因为constructor的微任务队列已经执行完了
