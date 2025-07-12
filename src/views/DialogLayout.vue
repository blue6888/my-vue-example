<script setup lang="ts"></script>
<template>
  <div>
    <div class="popup-overlay bg-bg-white-0">
      <div class="popup-content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
.popup-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}
.popup-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
}
</style>
