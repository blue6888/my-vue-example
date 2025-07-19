<script setup lang="ts">
import { onMounted, ref } from 'vue'

const columns = [
  { title: 'Period', dataIndex: 'period' },
  { title: 'Number', dataIndex: 'number' },
]
const rows = [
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
]
function dealColor(value: number) {
  if (value === 0) return 'zero'
  if (value === 5) return 'five'
  if (value % 2 === 0) return 'even'
  else return 'odd'
}
const refs = ref<any[]>([])
const lines = ref<{ x1: number; y1: number; x2: number; y2: number }[]>([])
function getRef(row: number, numberIndex: number, el: any) {
  if (!refs.value[row]) {
    refs.value[row] = []
  }
  refs.value[row][numberIndex] = el
}

const updateLines = () => {
  lines.value = []
  const container = document.querySelector('.table-wrapper')
  if (!container) return
  const svgBox = container?.getBoundingClientRect()

  for (let i = 0; i < rows.length - 1; i++) {
    const cur = rows[i]
    const next = rows[i + 1]

    const startEl = refs.value[i]?.[cur.activeIndex]
    const endEl = refs.value[i + 1]?.[next.activeIndex]

    if (!startEl || !endEl) continue

    const sBox = startEl.getBoundingClientRect()
    const eBox = endEl.getBoundingClientRect()

    const r = sBox.width / 2

    const sCenter = {
      x: sBox.left + r - svgBox.left,
      y: sBox.top + r - svgBox.top,
    }

    const eCenter = {
      x: eBox.left + r - svgBox.left,
      y: eBox.top + r - svgBox.top,
    }

    const sEdge = getEdgePosition(sCenter.x, sCenter.y, eCenter.x, eCenter.y, r)
    const eEdge = getEdgePosition(eCenter.x, eCenter.y, sCenter.x, sCenter.y, r)

    lines.value.push({
      x1: sEdge.x,
      y1: sEdge.y,
      x2: eEdge.x,
      y2: eEdge.y,
    })
  }
}
const getEdgePosition = (x1: number, y1: number, x2: number, y2: number, r: number) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy)
  if (len === 0) return { x: x1, y: y1 }
  const ratio = r / len
  return {
    x: x1 + dx * ratio,
    y: y1 + dy * ratio,
  }
}

onMounted(() => {
  updateLines()
})
</script>

<template>
  <div class="table-wrapper relative">
    <table>
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.dataIndex">
            {{ col.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in rows" :key="row.id" class="border-b-[1px]">
          <td>{{ row.id }}</td>
          <td>
            <div class="flex justify-center items-center">
              <span
                v-for="(_, index) in 10"
                :key="index"
                class="border-[1px] border-[#BBB] text-[#bbb] mr-[4px] last:mr-0 rounded-[100px] size-[16px] shrink-0 flex items-center justify-center text-[12px]"
                :class="[index === row.activeIndex ? dealColor(index) : '']"
                :ref="(el) => getRef(rowIndex, index, el)"
                >{{ index }}</span
              >
            </div>
          </td>
        </tr>
      </tbody>
    </table>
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
</template>
<style scoped lang="scss">
table {
  width: 100%;
  border-collapse: collapse;
  thead {
    th {
      text-align: center;
      height: 40px;
    }
  }
  tbody {
    td {
      text-align: center;
      height: 40px;
    }
  }
}
.zero {
  background: linear-gradient(135deg, #fb4e4e 50%, #eb43dd 50%);
  color: #fff;
  border: none;
}
.five {
  background: linear-gradient(135deg, #5cba47 50%, #eb43dd 50%);
  color: #fff;
  border: none;
}
.even {
  background: #fb4e4e;
  color: #fff;
  border: none;
}
.odd {
  background: #5cba47;
  color: #fff;
  border: none;
}
.svg-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
