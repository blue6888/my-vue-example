// HomeView.vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { loadLanguageAsync } from '@/modules/i18n'

const i18n = useI18n()
const { locale, t } = useI18n()
</script>

<template>
  <main>home</main>
  <main @click="loadLanguageAsync('en')">en</main>
  <main @click="loadLanguageAsync('zh')">zh</main>
  <RouterLink to="/">{{ t('第一个key') }}</RouterLink>
  <RouterLink to="about">About</RouterLink>
  <RouterLink to="pop">pop</RouterLink>
  <router-view />

  <router-view name="popup" v-slot="{ Component }">
    <transition name="dialog-slide">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<style scoped>
.dialog-slide-enter-active,
.dialog-slide-leave-active {
  transition: all 1s ease;
}
.dialog-slide-enter-from,
.dialog-slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
.dialog-slide-enter-to,
.dialog-slide-leave-from {
  transform: translateX(0);
  opacity: 1;
}
</style>
