<script setup lang="ts">
// Spectrum from "vibe coding" to "professional / production" engineering.
</script>

<template>
  <div class="spec">
    <div class="track">
      <div class="knob k-left" v-click="1"><span>V</span></div>
      <div class="knob k-right" v-click="2"><span>P</span></div>
    </div>

    <div class="ends">
      <div v-click="1" class="end left">
        <div class="end-h">Vibe coding</div>
        <div class="end-q">&ldquo;Give in to the vibes, forget the code exists.&rdquo;</div>
        <ul>
          <li>For <b>non-practitioners</b> &mdash; democratizes building</li>
          <li>Throwaway, weekend, prototype software</li>
          <li>You <b>don't read</b> the diff &mdash; you accept it</li>
          <li>The artifact is the <em>outcome</em>, not the code</li>
        </ul>
      </div>
      <div v-click="2" class="end right">
        <div class="end-h">Professional engineering</div>
        <div class="end-q">&ldquo;The software is the product &mdash; you own it.&rdquo;</div>
        <ul>
          <li>For people who <b>ship &amp; maintain</b> systems</li>
          <li>You must <b>understand</b> every change</li>
          <li>AI accelerates; <em>you stay accountable</em></li>
          <li>Review, tests, architecture remain yours</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.spec { padding: 0.5rem 1rem; }
.track {
  position: relative; height: 10px; border-radius: 999px; margin: 1.2rem 3rem 2.4rem;
  background: linear-gradient(90deg, #0f9d6b, #0a91c7 45%, #7c3aed);
  box-shadow: 0 4px 14px rgba(10, 145, 199, 0.2);
}
.knob {
  position: absolute; top: 50%; transform: translate(-50%, -50%);
  width: 38px; height: 38px; border-radius: 50%;
  display: grid; place-items: center; font-size: 1rem; font-weight: 800; color: #10243a;
  background: #fff; border: 2px solid #0a91c7;
  box-shadow: 0 4px 12px rgba(11, 37, 64, 0.18);
}
.k-left { left: 0; border-color: #0f9d6b; }
.k-right { left: 100%; border-color: #7c3aed; }
.ends { display: grid; grid-template-columns: 1fr 1fr; gap: 1.4rem; }
.end {
  padding: 1rem 1.1rem; background: #fff;
  border: 1px solid rgba(6, 44, 78, 0.1); border-radius: 16px;
  box-shadow: 0 10px 24px rgba(11, 37, 64, 0.07);
}
.end.left { border-top: 3px solid #0f9d6b; }
.end.right { border-top: 3px solid #7c3aed; }
.end-h { font-weight: 800; font-size: 1.2rem; color: #10243a; }
.end-q { font-style: italic; font-size: 0.8rem; color: #51657a; margin: 0.25rem 0 0.6rem; }
.end ul { font-size: 0.82rem; line-height: 1.5; padding-left: 1rem; color: #25394d; }
</style>
