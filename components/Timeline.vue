<script setup lang="ts">
interface Milestone {
  year: string
  title: string
  desc: string
  color?: string
}
defineProps<{ items: Milestone[] }>()
</script>

<template>
  <div class="tl">
    <div class="tl-line" />
    <div
      v-for="(m, i) in items"
      :key="i"
      v-click="i + 1"
      class="tl-item"
      :style="{ '--accent': m.color || '#0a91c7' }"
    >
      <div class="tl-dot" />
      <div class="tl-year">{{ m.year }}</div>
      <div class="tl-card">
        <div class="tl-title">{{ m.title }}</div>
        <div class="tl-desc">{{ m.desc }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tl {
  position: relative;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 0.5rem;
  padding: 2.5rem 0 0.5rem;
  margin-top: 1rem;
}
.tl-line {
  position: absolute;
  top: 3.1rem;
  left: 4%;
  right: 4%;
  height: 3px;
  border-radius: 3px;
  background: linear-gradient(90deg, #0a91c7, #7c3aed, #0f9d6b);
  opacity: 0.55;
}
.tl-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.tl-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 5px #fff, 0 0 0 6px color-mix(in srgb, var(--accent) 35%, transparent);
  margin-bottom: 0.6rem;
}
.tl-year {
  font-weight: 800;
  font-size: 1.15rem;
  color: var(--accent);
  margin-bottom: 0.5rem;
}
.tl-card {
  padding: 0.7rem 0.6rem;
  width: 100%;
  min-height: 6.2rem;
  background: #fff;
  border: 1px solid rgba(6, 44, 78, 0.1);
  border-top: 3px solid var(--accent);
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(11, 37, 64, 0.07);
}
.tl-title { font-weight: 700; font-size: 0.92rem; color: #10243a; margin-bottom: 0.25rem; }
.tl-desc { font-size: 0.74rem; line-height: 1.25; color: #51657a; }
</style>
