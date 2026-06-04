<script setup lang="ts">
// Perceive -> reason -> act -> observe loop around an LLM core (no emoji).
const nodes = [
  { step: '1', label: 'Perceive', sub: 'task / state', angle: -90, color: '#0a91c7' },
  { step: '2', label: 'Reason', sub: 'plan action', angle: 0, color: '#7c3aed' },
  { step: '3', label: 'Act', sub: 'call a tool', angle: 90, color: '#d97a0a' },
  { step: '4', label: 'Observe', sub: 'read result', angle: 180, color: '#0f9d6b' },
]
const R = 120
const pos = (a: number) => ({
  left: `calc(50% + ${Math.cos((a * Math.PI) / 180) * R}px)`,
  top: `calc(50% + ${Math.sin((a * Math.PI) / 180) * R}px)`,
})
</script>

<template>
  <div class="loop">
    <svg class="ring" viewBox="0 0 320 320">
      <circle cx="160" cy="160" r="120" class="track" />
      <circle cx="160" cy="160" r="120" class="spin" />
    </svg>

    <div class="core">
      <div class="core-l">LLM</div>
      <div class="core-s">reasoning core</div>
    </div>

    <div
      v-for="(n, i) in nodes"
      :key="i"
      v-click="i + 1"
      class="node"
      :style="{ ...pos(n.angle), '--c': n.color }"
    >
      <div class="n-step">{{ n.step }}</div>
      <div class="n-l">{{ n.label }}</div>
      <div class="n-s">{{ n.sub }}</div>
    </div>
  </div>
</template>

<style scoped>
.loop { position: relative; width: 320px; height: 320px; margin: 0.5rem auto; }
.ring { position: absolute; inset: 0; width: 100%; height: 100%; }
.track { fill: none; stroke: rgba(6, 44, 78, 0.12); stroke-width: 2; }
.spin {
  fill: none; stroke: rgba(10, 145, 199, 0.75);
  stroke-width: 3; stroke-dasharray: 60 700; stroke-linecap: round;
  animation: dash 3.2s linear infinite;
  transform-origin: 160px 160px;
}
@keyframes dash { to { stroke-dashoffset: -760; } }
.core {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
  width: 110px; height: 110px; border-radius: 50%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: #fff;
  border: 1px solid rgba(10, 145, 199, 0.5);
  box-shadow: 0 8px 26px rgba(10, 145, 199, 0.2);
}
.core-l { font-weight: 800; font-size: 1.5rem; color: #005587; }
.core-s { font-size: 0.62rem; color: #51657a; }
.node {
  position: absolute; transform: translate(-50%, -50%);
  width: 96px; padding: 0.5rem; text-align: center;
  background: #fff;
  border: 1px solid rgba(6, 44, 78, 0.1);
  border-top: 2px solid var(--c);
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(11, 37, 64, 0.08);
}
.n-step {
  width: 1.25rem; height: 1.25rem; margin: 0 auto 0.15rem;
  border-radius: 50%; background: var(--c); color: #fff;
  font-size: 0.72rem; font-weight: 800; line-height: 1.25rem;
}
.n-l { font-weight: 700; font-size: 0.82rem; color: var(--c); }
.n-s { font-size: 0.62rem; color: #51657a; }
</style>
