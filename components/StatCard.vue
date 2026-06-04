<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = withDefaults(defineProps<{
  value: number
  suffix?: string
  label: string
  accent?: string
  duration?: number
}>(), { suffix: '%', accent: '#0a91c7', duration: 1100 })

const display = ref(0)
onMounted(() => {
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / props.duration)
    const eased = 1 - Math.pow(1 - t, 3)
    display.value = Math.round(eased * props.value)
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})
</script>

<template>
  <div class="stat" :style="{ '--accent': accent }">
    <div class="stat-num">
      {{ display }}<span class="stat-suffix">{{ suffix }}</span>
    </div>
    <div class="stat-label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat {
  padding: 1.1rem 1rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  background: #fff;
  border: 1px solid rgba(6, 44, 78, 0.1);
  border-top: 4px solid var(--accent);
  border-radius: 16px;
  box-shadow: 0 10px 24px rgba(11, 37, 64, 0.08);
}
.stat-num {
  font-size: 2.9rem;
  font-weight: 800;
  line-height: 1;
  background: linear-gradient(120deg, #10243a, var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.stat-suffix { font-size: 1.4rem; }
.stat-label { margin-top: 0.5rem; font-size: 0.82rem; color: #51657a; line-height: 1.3; }
</style>
