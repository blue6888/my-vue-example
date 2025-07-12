// replaceTailwindColors.js

import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'url'
import colorObj from '../color.js' // 引入颜色映射
const dir = './src'
const __filename = fileURLToPath(import.meta.url)
console.log('🚀 ~ __filename:', __filename)

const needObj = {
  bg: /bg-\[#([0-9a-fA-F]{6})\]/g,
  text: /text-\[#([0-9a-fA-F]{6})\]/g,
}

function walk(dirpath, cb) {
  const dirs = fs.readdirSync(dirpath)
  dirs.forEach((file) => {
    const fullPath = path.join(dirpath, file)
    const curFileStats = fs.statSync(fullPath)
    if (curFileStats.isDirectory()) {
      walk(fullPath, cb)
    } else {
      cb(fullPath)
    }
  })
}

function replaceClass(target, pattern, type) {
  const curFile = fs.readFileSync(target, 'utf-8')
  let _curFile = curFile

  _curFile = _curFile.replace(pattern, (ori, hex, position, allStr) => {
    const color = `#${hex.toLowerCase()}`
    const targetReplace = colorObj[type][color]
    return targetReplace || ori
  })

  if (_curFile !== curFile) {
    fs.writeFileSync(target, _curFile)
    console.log(`✅已替换=>${target}`)
  }
}

for (const key in needObj) {
  const tar = needObj[key]
  walk(dir, (file) => {
    if (/\.(vue|ts|js|css|scss|html)$/.test(file)) {
      replaceClass(file, tar, key)
    }
  })
}
