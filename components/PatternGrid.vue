<script setup lang="ts">
interface Pattern {
  title: string
  ai: string
  you: string
  note: string
  color: string
}
defineProps<{ items: Pattern[] }>()
</script>

<template>
  <div class="grid">
    <div
      v-for="(p, i) in items"
      :key="i"
      v-click="i + 1"
      class="pat"
      :style="{ '--c': p.color }"
    >
      <div class="head">
        <span class="ti">{{ p.title }}</span>
      </div>
      <div class="lanes">
        <div class="lane ai">
          <span class="who who-ai">AI</span>
          <span class="task">{{ p.ai }}</span>
        </div>
        <div class="lane you">
          <span class="who who-you">You</span>
          <span class="task">{{ p.you }}</span>
        </div>
      </div>
      <div class="note">{{ p.note }}</div>
    </div>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.pat {
  padding: 0.9rem 1rem; background: #fff;
  border: 1px solid rgba(6, 44, 78, 0.1); border-top: 3px solid var(--c);
  border-radius: 16px; box-shadow: 0 8px 22px rgba(11, 37, 64, 0.07);
}
.head { margin-bottom: 0.55rem; }
.ti { font-weight: 800; font-size: 1.02rem; color: #10243a; }
.lanes { display: flex; flex-direction: column; gap: 0.4rem; }
.lane {
  display: grid; grid-template-columns: auto 1fr; gap: 0.6rem; align-items: center;
  padding: 0.35rem 0.55rem; border-radius: 10px;
}
.lane.ai { background: color-mix(in srgb, var(--c) 12%, #fff); }
.lane.you { background: #f3f6f9; }
.who {
  font-weight: 800; font-size: 0.68rem; letter-spacing: 0.03em;
  padding: 0.12rem 0.45rem; border-radius: 6px; white-space: nowrap; color: #fff;
}
.who-ai { background: var(--c); }
.who-you { background: #51657a; }
.task { font-size: 0.82rem; color: #25394d; }
.note { margin-top: 0.55rem; font-size: 0.72rem; font-style: italic; color: #51657a; }
</style>
