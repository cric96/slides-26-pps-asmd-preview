<script setup lang="ts">
// Visual fork: two directions where Generative AI meets code.
</script>

<template>
  <div class="fork">
    <div class="origin">
      <div class="origin-t">Generative AI<br />meets code</div>
    </div>

    <svg class="wires" viewBox="0 0 200 70" preserveAspectRatio="none">
      <path d="M100,4 C100,40 30,30 30,66" />
      <path d="M100,4 C100,40 170,30 170,66" />
    </svg>

    <div class="paths">
      <div v-click="1" class="path path-a">
        <div class="path-tag" style="--c:#7c3aed">AI is hard to build with</div>
        <h3>AI Engineering</h3>
        <p>Apply <em>software engineering</em> to engineer reliable AI applications.</p>
        <ul>
          <li><b>Stochasticity</b> — same input, different output</li>
          <li><b>Velocity</b> — models &amp; APIs change weekly</li>
          <li><b>Interaction</b> — language in, language out</li>
        </ul>
      </div>

      <div v-click="2" class="path path-b">
        <div class="path-tag" style="--c:#0f9d6b">AI understands code well</div>
        <h3>AI-Assisted Coding</h3>
        <p>The model <em>writes &amp; reasons</em> about code alongside you.</p>
        <ul>
          <li><b>Autocomplete</b> — Codex, Copilot</li>
          <li><b>Vibe coding</b> — non-devs ship software</li>
          <li><b>Coding agents</b> — autonomous dev loops</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fork { position: relative; display: flex; flex-direction: column; align-items: center; }
.origin {
  padding: 0.7rem 1.4rem; text-align: center; z-index: 2;
  background: #fff;
  border: 1px solid rgba(10, 145, 199, 0.5);
  border-radius: 14px;
  box-shadow: 0 6px 20px rgba(10, 145, 199, 0.14);
}
.origin-t { font-weight: 800; font-size: 1rem; line-height: 1.15; color: #10243a; }
.wires { width: 70%; height: 56px; margin-top: -4px; }
.wires path { fill: none; stroke: rgba(6, 44, 78, 0.28); stroke-width: 2; }
.paths { display: grid; grid-template-columns: 1fr 1fr; gap: 1.6rem; width: 100%; margin-top: -2px; }
.path {
  border-radius: 16px; padding: 1.1rem 1.2rem;
  background: #fff;
  border: 1px solid rgba(6, 44, 78, 0.1);
  box-shadow: 0 10px 26px rgba(11, 37, 64, 0.08);
}
.path-a { border-top: 3px solid #7c3aed; }
.path-b { border-top: 3px solid #0f9d6b; }
.path-tag {
  display: inline-block; font-size: 0.72rem; font-weight: 700;
  padding: 0.18rem 0.6rem; border-radius: 999px; margin-bottom: 0.5rem;
  color: var(--c); border: 1px solid var(--c); background: color-mix(in srgb, var(--c) 10%, #fff);
}
.path h3 { font-size: 1.35rem; font-weight: 800; margin: 0.1rem 0 0.3rem; color: #10243a; }
.path p { font-size: 0.86rem; color: #3c5168; margin-bottom: 0.5rem; }
.path ul { font-size: 0.82rem; line-height: 1.5; padding-left: 1rem; color: #25394d; }
.path li::marker { color: var(--c); }
</style>
