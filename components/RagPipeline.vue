<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// Visual, step-by-step RAG: documents -> chunks -> vector space -> retrieval -> answer.
const { $clicks } = useSlideContext()
const step = computed(() => ($clicks?.value ?? 0))
const TOTAL = 6

const chunks = [
  { t: 'great food', c: '#0a91c7' },
  { t: 'slow service', c: '#0ea5e9' },
  { t: 'cozy place', c: '#6366f1' },
  { t: 'long wait', c: '#14b8a6' },
  { t: 'friendly staff', c: '#8b5cf6' },
  { t: 'will return', c: '#0f9d6b' },
]
// Each chunk becomes one point in the vector space.
const dots = [
  { id: 1, x: 55, y: 45, c: '#0a91c7' },
  { id: 2, x: 120, y: 34, c: '#0ea5e9' },
  { id: 3, x: 182, y: 58, c: '#6366f1' },
  { id: 4, x: 82, y: 118, c: '#14b8a6' },
  { id: 5, x: 165, y: 120, c: '#8b5cf6' },
  { id: 6, x: 214, y: 96, c: '#0f9d6b' },
]
const query = { x: 150, y: 80 }
const near = [2, 3, 5] // nearest neighbours to the query
const isNear = (id: number) => near.includes(id)

const captions: Record<number, string> = {
  0: 'Click through: how documents become retrievable knowledge.',
  1: 'Start from your source documents.',
  2: 'Split each document into small text chunks.',
  3: 'Embed every chunk: it becomes a point in a vector space.',
  4: 'At runtime, the user asks a question.',
  5: 'Embed the query and find its nearest points — the relevant chunks.',
  6: 'The LLM answers, grounded in those retrieved chunks.',
}
</script>

<template>
  <div class="rag">
    <span v-click="TOTAL" class="sr" />

    <div class="board">
      <!-- Documents -->
      <div class="panel" :class="{ on: step >= 1, dim: step > 2 }">
        <div class="ptitle">Documents</div>
        <div class="docs">
          <svg v-for="d in 3" :key="d" class="doc" viewBox="0 0 40 52" :style="{ transitionDelay: `${d * 60}ms` }">
            <rect x="3" y="2" width="34" height="48" rx="4" fill="#fff" stroke="#c4d3e0" />
            <line v-for="l in 5" :key="l" x1="9" :y1="11 + l * 6" x2="31" :y2="11 + l * 6" stroke="#dbe6ef" stroke-width="2" />
          </svg>
        </div>
      </div>

      <div class="arr" :class="{ lit: step >= 2 }">&rarr;</div>

      <!-- Chunks -->
      <div class="panel" :class="{ on: step >= 2, dim: step > 3 }">
        <div class="ptitle">Text chunks</div>
        <div class="chunks">
          <div v-for="(c, i) in chunks" :key="i" class="chunk" :style="{ '--c': c.c, transitionDelay: `${i * 50}ms` }">
            <span>{{ c.t }}</span>
          </div>
        </div>
      </div>

      <div class="arr" :class="{ lit: step >= 3 }">&rarr;</div>

      <!-- Vector space -->
      <div class="panel space-panel" :class="{ on: step >= 3 }">
        <div class="ptitle">Vector space</div>
        <svg class="vs" viewBox="0 0 260 165">
          <rect x="2" y="2" width="256" height="161" rx="10" class="vs-bg" />
          <line v-for="g in 3" :key="'gx' + g" :x1="g * 64" y1="6" :x2="g * 64" y2="159" class="grid" />
          <line v-for="g in 2" :key="'gy' + g" x1="6" :y1="g * 54" x2="254" :y2="g * 54" class="grid" />

          <!-- retrieval links -->
          <g v-if="step >= 5">
            <line v-for="id in near" :key="'l' + id"
              :x1="query.x" :y1="query.y" :x2="dots[id - 1].x" :y2="dots[id - 1].y" class="rline" />
          </g>

          <!-- chunk points -->
          <circle v-for="d in dots" :key="d.id"
            :cx="d.x" :cy="d.y"
            :r="step >= 5 && isNear(d.id) ? 7 : 5"
            :fill="d.c"
            class="dot"
            :class="{ shown: step >= 3, near: step >= 5 && isNear(d.id) }"
            :style="{ transitionDelay: `${d.id * 60}ms` }" />

          <!-- query point -->
          <g v-if="step >= 5" class="qpoint">
            <circle :cx="query.x" :cy="query.y" r="9" fill="none" stroke="#d97a0a" stroke-width="2" class="qring" />
            <polygon
              :points="`${query.x},${query.y - 6} ${query.x + 5.5},${query.y + 4} ${query.x - 5.5},${query.y + 4}`"
              fill="#d97a0a" />
          </g>
        </svg>
        <div class="vs-foot" v-if="step >= 3 && step < 4">indexed &mdash; offline</div>
        <div class="vs-foot" v-else-if="step >= 5" style="color:#d97a0a">query &amp; nearest k</div>
        <div class="vs-foot" v-else>&nbsp;</div>
      </div>
    </div>

    <!-- online row -->
    <div class="online">
      <div class="obox q" :class="{ on: step >= 4 }">
        <span class="olab">User query</span>
        <span class="oval">&ldquo;is the service fast?&rdquo;</span>
      </div>
      <div class="oarr" :class="{ lit: step >= 5 }">&rarr;&nbsp;retrieve&nbsp;&rarr;</div>
      <div class="obox a" :class="{ on: step >= 6 }">
        <span class="olab">LLM answer</span>
        <span class="oval">grounded in retrieved chunks</span>
      </div>
    </div>

    <div class="caption">
      <span class="step-no" v-if="step > 0">{{ step }}/{{ TOTAL }}</span>
      {{ captions[step] }}
    </div>
  </div>
</template>

<style scoped>
.rag { display: flex; flex-direction: column; gap: 0.5rem; }
.sr { position: absolute; width: 0; height: 0; opacity: 0; }

.board { display: grid; grid-template-columns: 1fr auto 1.25fr auto 1.9fr; align-items: stretch; gap: 0.4rem; }
.panel {
  background: #fff; border: 1px solid rgba(6, 44, 78, 0.1); border-radius: 14px;
  padding: 0.55rem 0.6rem; box-shadow: 0 6px 16px rgba(11, 37, 64, 0.06);
  opacity: 0.35; transition: opacity 0.4s ease;
  display: flex; flex-direction: column;
}
.panel.on { opacity: 1; }
.panel.dim { opacity: 0.6; }
.ptitle { font-size: 0.74rem; font-weight: 800; color: #10243a; margin-bottom: 0.4rem; text-align: center; }

.docs { display: flex; justify-content: center; gap: 0.25rem; align-items: center; flex: 1; }
.doc { width: 38px; height: auto; opacity: 0; transform: translateY(6px); transition: all 0.4s ease; }
.panel.on .doc { opacity: 1; transform: translateY(0); }

.chunks { display: grid; grid-template-columns: 1fr 1fr; gap: 0.3rem; flex: 1; align-content: center; }
.chunk {
  font-size: 0.62rem; color: #2a3f54; background: #f6f9fc;
  border: 1px solid rgba(6, 44, 78, 0.1); border-left: 3px solid var(--c);
  border-radius: 6px; padding: 0.18rem 0.32rem; text-align: left;
  opacity: 0; transform: scale(0.9); transition: all 0.35s ease;
}
.panel.on .chunk { opacity: 1; transform: scale(1); }

.space-panel { }
.vs { width: 100%; height: auto; }
.vs-bg { fill: #f7fafd; stroke: rgba(10, 145, 199, 0.3); }
.grid { stroke: rgba(10, 145, 199, 0.08); stroke-width: 1; }
.dot { opacity: 0; transition: opacity 0.4s ease, r 0.3s ease; }
.dot.shown { opacity: 1; }
.dot.near { filter: drop-shadow(0 0 4px currentColor); }
.rline { stroke: #d97a0a; stroke-width: 1.5; stroke-dasharray: 3 3; opacity: 0.8; }
.qring { animation: qpulse 1.4s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
@keyframes qpulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
.vs-foot { font-size: 0.62rem; text-align: center; color: #51657a; margin-top: 0.15rem; font-style: italic; }

.arr { display: flex; align-items: center; color: #c2cedb; font-weight: 800; transition: color 0.3s ease; }
.arr.lit { color: #0a91c7; }

.online { display: grid; grid-template-columns: 1fr auto 1fr; gap: 0.5rem; align-items: center; }
.obox {
  background: #fff; border: 1px solid rgba(6, 44, 78, 0.12); border-radius: 10px;
  padding: 0.4rem 0.7rem; display: flex; gap: 0.5rem; align-items: baseline;
  opacity: 0.35; transition: opacity 0.4s ease;
}
.obox.on { opacity: 1; }
.obox.q { border-left: 3px solid #d97a0a; }
.obox.a { border-left: 3px solid #0f9d6b; }
.olab { font-size: 0.66rem; font-weight: 800; color: #51657a; white-space: nowrap; }
.oval { font-size: 0.74rem; color: #2a3f54; }
.oarr { font-size: 0.72rem; font-weight: 700; color: #c2cedb; white-space: nowrap; transition: color 0.3s ease; }
.oarr.lit { color: #d97a0a; }

.caption { min-height: 1.3rem; font-size: 0.86rem; color: #2a3f54; text-align: center; }
.step-no {
  display: inline-block; font-weight: 800; color: #0a91c7;
  background: color-mix(in srgb, #0a91c7 12%, #fff); border-radius: 6px;
  padding: 0.02rem 0.4rem; margin-right: 0.4rem; font-size: 0.78rem;
}
</style>
