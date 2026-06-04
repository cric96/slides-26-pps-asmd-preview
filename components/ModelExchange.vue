<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

// One request, end-to-end: a concrete sentiment-classification example.
const { $clicks } = useSlideContext()
const step = computed(() => ($clicks?.value ?? 0))
const TOTAL = 5

const stages = [
  { step: 1, kind: 'app',   tag: 'Your application', val: 'Review("Great food, but slow service")', sub: 'a domain object' },
  { step: 2, kind: 'in',    tag: 'Marshal input',    val: 'system: "Classify sentiment as JSON"\nuser: review text', sub: 'build the prompt' },
  { step: 3, kind: 'model', tag: 'Foundation model', val: 'frozen · general · stochastic', sub: 'the only "AI" part' },
  { step: 4, kind: 'out',   tag: 'Free-form text',   val: '{ "sentiment": "mixed" }', sub: 'may vary run to run' },
  { step: 5, kind: 'parse', tag: 'Marshal output',   val: 'Sentiment.MIXED', sub: 'typed + validated' },
]

const captions: Record<number, string> = {
  0: 'You don\'t train the model — you wrap it. Follow one request through the app.',
  1: 'Your application holds structured domain data — here, a customer review.',
  2: 'Marshal in: render that data into a prompt (a system role + the review).',
  3: 'Call the frozen foundation model — general, but stochastic and untyped.',
  4: 'It replies with free-form text, which can differ from one run to the next.',
  5: 'Marshal out: parse and validate the text back into a typed result your code can use.',
}

const state = (s: number) => (step.value > s ? 'done' : step.value === s ? 'active' : 'idle')
</script>

<template>
  <div class="mx">
    <span v-click="TOTAL" class="sr" />

    <div class="row">
      <template v-for="(s, i) in stages" :key="i">
        <div class="stage" :class="[s.kind, state(s.step)]">
          <div class="tag">{{ s.tag }}</div>
          <pre class="val">{{ s.val }}</pre>
          <div class="sub">{{ s.sub }}</div>
        </div>
        <div v-if="i < stages.length - 1" class="arr" :class="{ lit: step >= s.step + 1 }">&rarr;</div>
      </template>
    </div>

    <div class="loop-note" :class="{ lit: step >= 5 }">
      &#8634; invalid or off-format? <b>retry</b> or fall back to a <b>safe default</b>
    </div>

    <div class="caption">
      <span class="step-no" v-if="step > 0">{{ step }}/{{ TOTAL }}</span>
      {{ captions[step] }}
    </div>
  </div>
</template>

<style scoped>
.mx { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
.sr { position: absolute; width: 0; height: 0; opacity: 0; }
.row { display: flex; align-items: stretch; justify-content: center; gap: 0.4rem; width: 100%; }
.stage {
  flex: 1; min-width: 0; padding: 0.6rem 0.55rem; border-radius: 12px; text-align: center;
  background: #f1f4f7; border: 1px solid rgba(6, 44, 78, 0.12);
  transition: all 0.3s ease; transform: scale(1);
}
.stage.done { background: #fff; border-color: rgba(10,145,199,.4); }
.stage.active {
  background: #fff; transform: scale(1.05);
  box-shadow: 0 0 0 3px rgba(10,145,199,.16), 0 8px 18px rgba(10,145,199,.2);
  border-color: #0a91c7; animation: pulse 1.5s ease-in-out infinite;
}
.stage.model.active { border-color: #7c3aed; box-shadow: 0 0 0 3px rgba(124,58,237,.16), 0 8px 18px rgba(124,58,237,.22); }
.stage.parse.active { border-color: #0f9d6b; box-shadow: 0 0 0 3px rgba(15,157,107,.16), 0 8px 18px rgba(15,157,107,.22); }
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 3px rgba(10,145,199,.14), 0 8px 16px rgba(10,145,199,.16); }
  50% { box-shadow: 0 0 0 6px rgba(10,145,199,.09), 0 10px 20px rgba(10,145,199,.26); }
}
.tag { font-size: 0.72rem; font-weight: 800; color: #10243a; margin-bottom: 0.3rem; }
.stage.model .tag { color: #7c3aed; }
.stage.parse .tag { color: #0f9d6b; }
.val {
  font-family: 'Fira Code', monospace; font-size: 0.6rem; line-height: 1.25;
  color: #2a3f54; background: transparent; margin: 0; white-space: pre-wrap; word-break: break-word;
}
.sub { font-size: 0.6rem; color: #7488a0; margin-top: 0.3rem; font-style: italic; }
.arr { display: flex; align-items: center; color: #c2cedb; font-weight: 800; font-size: 1.1rem; transition: color 0.3s ease; }
.arr.lit { color: #0a91c7; }
.loop-note {
  font-size: 0.74rem; color: #b06a0a; background: #fff6e9; border: 1px dashed #e6b266;
  border-radius: 8px; padding: 0.25rem 0.7rem; opacity: 0.35; transition: opacity 0.35s ease;
}
.loop-note.lit { opacity: 1; }
.loop-note b { color: #9a5a06; }
.caption { margin-top: 0.2rem; min-height: 1.4rem; font-size: 0.86rem; color: #2a3f54; text-align: center; max-width: 46rem; }
.step-no {
  display: inline-block; font-weight: 800; color: #0a91c7;
  background: color-mix(in srgb, #0a91c7 12%, #fff); border-radius: 6px;
  padding: 0.02rem 0.4rem; margin-right: 0.4rem; font-size: 0.78rem;
}
</style>
