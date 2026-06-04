<script setup lang="ts">
const levels = [
  { n: 'L0', t: 'Manual', d: 'Human writes every line. No AI.', who: 'You', c: '#64748b' },
  { n: 'L1', t: 'Completion', d: 'Inline suggestions; you accept token-by-token.', who: 'You drive', c: '#0a91c7' },
  { n: 'L2', t: 'Conversational', d: 'You ask in chat, paste back, integrate.', who: 'You drive', c: '#0e9bb8' },
  { n: 'L3', t: 'Assisted edits', d: 'AI edits files in your repo; you review diffs.', who: 'Shared', c: '#7c3aed' },
  { n: 'L4', t: 'Coding agent', d: 'AI plans, edits, runs tests, iterates on a task.', who: 'AI drives', c: '#d97a0a' },
  { n: 'L5', t: 'Autonomous', d: 'AI owns a goal end-to-end; you set intent & verify.', who: 'AI drives', c: '#0f9d6b' },
]
</script>

<template>
  <div class="ladder">
    <div
      v-for="(l, i) in levels"
      :key="i"
      v-click="i + 1"
      class="rung"
      :style="{ '--c': l.c, '--w': `${52 + i * 8}%` }"
    >
      <div class="bar">
        <div class="lvl">{{ l.n }}</div>
        <div class="body">
          <div class="t">{{ l.t }}</div>
          <div class="d">{{ l.d }}</div>
        </div>
        <div class="who">{{ l.who }}</div>
      </div>
    </div>
    <div class="axis">
      <span>human control</span>
      <span class="arrow">increasing autonomy &rarr;</span>
      <span>machine control</span>
    </div>
  </div>
</template>

<style scoped>
.ladder { display: flex; flex-direction: column; gap: 0.45rem; }
.rung { padding: 0; }
.bar {
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.8rem;
  width: var(--w); padding: 0.55rem 0.9rem; border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--c) 30%, #fff);
  background: linear-gradient(90deg, color-mix(in srgb, var(--c) 12%, #fff), #ffffff);
  box-shadow: 0 4px 12px rgba(11, 37, 64, 0.05);
  transition: width 0.4s ease;
}
.lvl { font-weight: 800; color: var(--c); font-size: 1rem; min-width: 1.8rem; }
.t { font-weight: 700; font-size: 0.9rem; color: #10243a; }
.d { font-size: 0.74rem; color: #51657a; }
.who {
  font-size: 0.68rem; font-weight: 700; color: var(--c);
  border: 1px solid color-mix(in srgb, var(--c) 40%, #fff);
  border-radius: 999px; padding: 0.1rem 0.5rem; white-space: nowrap;
}
.axis {
  display: flex; justify-content: space-between; align-items: center;
  margin-top: 0.5rem; font-size: 0.7rem; color: #51657a;
}
.arrow { letter-spacing: 0.08em; }
</style>
