<script setup lang="ts">
interface Layer {
  name: string
  desc: string
  color: string
}
defineProps<{ items: Layer[] }>()
</script>

<template>
  <div class="stack">
    <div
      v-for="(l, i) in items"
      :key="i"
      v-click="i + 1"
      class="layer"
      :style="{ '--c': l.color }"
    >
      <div class="num">{{ i + 1 }}</div>
      <div class="txt">
        <div class="n">{{ l.name }}</div>
        <div class="d">{{ l.desc }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stack { display: flex; flex-direction: column; gap: 0.5rem; }
.layer {
  display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 0.9rem;
  padding: 0.6rem 1rem; background: #fff;
  border: 1px solid rgba(6, 44, 78, 0.1); border-left: 4px solid var(--c);
  border-radius: 12px; box-shadow: 0 5px 14px rgba(11, 37, 64, 0.05);
}
.num {
  font-size: 1.05rem; font-weight: 800; color: #fff;
  width: 2.1rem; height: 2.1rem; border-radius: 10px;
  display: grid; place-items: center; background: var(--c);
}
.n { font-weight: 700; font-size: 0.98rem; color: #10243a; }
.d { font-size: 0.78rem; color: #51657a; }
</style>
