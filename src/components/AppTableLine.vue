<script setup lang="ts" name="AppTableLine">
interface Data {
  [key: string]: number | string
  activeIndex: number
}
interface Props {
  data: Data[]
}
const props = defineProps<Props>()

function dealColor(value: number) {
  if (value === 0) return 'zero'
  if (value === 5) return 'fine'
  if (value % 2 === 0) return 'even'
  else return 'odd'
}
</script>
<template>
  <div class="w-full">
    <div class="row flex items-center border-b-[1px] h-[40px]" v-for="item of data" :key="item.id">
      <span class="period mr-[10px]">{{ item.id }}</span>
      <span
        v-for="(_, index) of 10"
        :key="index"
        class="border-[1px] border-[#BBB] text-[#bbb] mr-[4px] last:mr-0 rounded-[100px] size-[16px] shrink-0 flex items-center justify-center text-[12px]"
        :class="[index === item.activeIndex ? dealColor(index) : '']"
        >{{ index }}</span
      >
    </div>
  </div>
</template>
<style scoped>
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
</style>
