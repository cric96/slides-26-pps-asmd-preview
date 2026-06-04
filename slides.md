---
theme: default
title: Generative AI and Code Development
info: |
  ## Generative AI and Code Development
  How the landscape is changing — AI Engineering & AI-Assisted Coding.
  Gianluca Aguzzi · Università di Bologna
class: text-left
highlighter: shiki
lineNumbers: false
drawings:
  persist: false
transition: slide-left
mdc: true
routerMode: hash
fonts:
  sans: Inter
  mono: Fira Code
---

<div class="kicker mb-4">Generative AI · Software Engineering · 2026</div>

# Generative AI <span class="gradient-text">and Code Development</span>

<div class="mt-10 flex gap-3 flex-wrap">
  <span class="chip" style="border:1px solid #7c3aed;color:#5b21b6">AI Engineering</span>
  <span class="chip" style="border:1px solid #0f9d6b;color:#0a6b49">AI-Assisted Coding</span>
</div>

<div class="abs-bl m-6 text-sm" style="color:#51657a">
  Gianluca Aguzzi · <a href="mailto:gianluca.aguzzi@unibo.it">gianluca.aguzzi@unibo.it</a> · Università di Bologna
</div>

---
layout: center
class: text-center
---

<div class="kicker">Part 0</div>

# Why, <span class="gradient-text">first of all?</span>


---
layout: two-cols-header
---

## <span class="accent">Software is changing (again)</span>

::left::

<div class="pr-4 mt-2">

<v-clicks>

- <b>Software 1.0</b> — <u>Code</u>: humans write explicit *rules*
- <b>Software 2.0</b> — <u>Weights</u>: we *train* neural nets from data
- <b>Software 3.0</b> — <u>Prompts</u>: we *program LLMs* in natural language

</v-clicks>

<div v-click class="mt-6 text-lg italic">
&ldquo;The hottest new programming language is <mark>English</mark>.&rdquo;
<div class="text-sm not-italic mt-1" style="color:#51657a">— Andrej Karpathy, on Software 3.0</div>
</div>

</div>

::right::

<div class="figure" style="max-width:350px">

![Software 1.0 to 3.0](./assets/soft-eng-improvements.png)

</div>

---

## <span class="accent">From autocompletion to agents</span>

<Timeline :items="[
  { year: '2021', title: 'OpenAI Codex', desc: 'LLMs trained on code → the first practical code generation.', color: '#0a91c7' },
  { year: '2021', title: 'GitHub Copilot', desc: 'Inline autocomplete becomes a daily developer tool.', color: '#0e9bb8' },
  { year: '2022', title: 'ChatGPT', desc: 'Conversational coding for everyone, in plain language.', color: '#0284c7' },
  { year: '2023', title: 'Cursor / chat-in-IDE', desc: 'The editor itself becomes AI-native; edits across files.', color: '#7c3aed' },
  { year: '2024–25', title: 'Coding agents', desc: 'Plan → edit → run tests → iterate, with growing autonomy.', color: '#0f9d6b' },
]" />

<div v-click class="mt-4 text-center text-sm" style="color:#3c5168">
In ~4 years: <b>code completion</b> &rarr; <b>answer questions</b> &rarr; <b>edit a multiple files</b> &rarr; <mark>own a task</mark>.
</div>

---
layout: center
---

## <span class="accent">AI is now the default</span>

<div class="grid grid-cols-3 gap-5 mt-6 px-6">
  <StatCard :value="85" label="of developers regularly use AI tools for coding (JetBrains, 2025)" accent="#0a91c7" />
  <StatCard :value="62" label="rely on at least one AI coding assistant, agent, or editor" accent="#7c3aed" />
  <StatCard :value="76" suffix="%" label="are using or plan to use AI tools in their workflow (industry surveys)" accent="#0f9d6b" />
</div>

<div v-click class="mt-8 text-center" style="color:#3c5168">
Adoption is no longer the question — <mark>how we engineer around it</mark> is.
</div>

<div class="abs-br m-3 text-xs" style="color:#8395a6">Source: JetBrains State of Developer Ecosystem 2025</div>

---
layout: two-cols-header
---

## <span class="accent">The work: what actually changes</span>

::left::

<div class="pr-4 mt-2">

<v-clicks>

- <mark>Faster</mark> boilerplate, scaffolding, and glue code
- <b>Lower barrier</b> to unfamiliar languages &amp; frameworks
- <u>Shift of effort</u>: from *typing* to *specifying, reviewing, verifying*
- <b>New failure modes</b>: confident-but-wrong code, silent regressions
- <b>New skills</b>: prompting, context curation, evaluation, trust calibration

</v-clicks>


</div>

::right::

<div class="figure mt-2">

![Developer sentiment about AI](./assets/dev-ai-society.png)

</div>
<div class="cap">How developers feel about AI's growing role (JetBrains, 2025).</div>

---
layout: center
class: text-center
---

<div class="kicker">Part I</div>

# Two perspectives on <span class="gradient-text">AI &amp; code</span>

<p class="mt-3 text-lg" style="color:#51657a">The same technology pulls in two directions</p>

---
class: px-10
---

## <span class="accent">The fork</span>

<TwoPaths class="mt-2" />

<!--
Left: AI is HARD to build with — that difficulty is what gives rise to "AI Engineering".
Right: AI is GOOD at code — that capability is what gives rise to "AI-Assisted Coding".
Same models, opposite vantage points. We'll take each in turn.
-->

---

## <span class="accent">Why is AI <span style="color:#7c3aed">hard</span> to build with?</span>

<div class="grid grid-cols-3 gap-4 mt-6">

<div v-click class="card p-4" style="border-top:3px solid #7c3aed">
<div class="font-bold text-lg">Stochasticity</div>
<ul class="text-xs mt-2 list-disc pl-4" style="color:#3c5168; line-height: 1.5;">
  <li class="mb-1.5"><mark>Non-determinism</mark> — the same input can produce different outputs across runs.</li>
  <li class="mb-1.5"><b>Risk:</b> exact-match assertions break; correctness becomes <u>statistical</u>, not exact.</li>
  <li class="mb-0"><b>Response:</b> validation, retries, and <u>evaluation</u> over acceptable ranges.</li>
</ul>
</div>

<div v-click class="card p-4" style="border-top:3px solid #0a91c7">
<div class="font-bold text-lg">Volatility</div>
<ul class="text-xs mt-2 list-disc pl-4" style="color:#3c5168; line-height: 1.5;">
  <li class="mb-1.5"><mark>Rapid change</mark> — new models, deprecated APIs, and shifting prices every few weeks.</li>
  <li class="mb-1.5"><b>Risk:</b> swapping a model moves <u>cost, latency, and accuracy</u> unexpectedly.</li>
  <li class="mb-0"><b>Response:</b> provider <u>abstraction layers</u>, pinned versions, regression evals.</li>
</ul>
</div>

<div v-click class="card p-4" style="border-top:3px solid #0f9d6b">
<div class="font-bold text-lg">Ambiguity</div>
<ul class="text-xs mt-2 list-disc pl-4" style="color:#3c5168; line-height: 1.5;">
  <li class="mb-1.5"><mark>Language interface</mark> — instructions are vague and context-dependent, not a typed API.</li>
  <li class="mb-1.5"><b>Risk:</b> small <u>prompt changes</u> shift behaviour; intent is hard to pin down.</li>
  <li class="mb-0"><b>Response:</b> careful prompting, <u>structured output</u> with schemas, parse &amp; retry.</li>
</ul>
</div>

</div>

<div v-click class="mt-7 text-center text-lg">
Applying <b>software engineering</b> to tame these → we call it <mark>AI Engineering</mark>.
</div>

---
layout: two-cols-header
---

## <span class="accent">Why is AI <span style="color:#0f9d6b">good</span> at code?</span>

::left::

<div class="pr-5 mt-2">

<v-clicks>

- Code is <b>abundant, structured, and verifiable</b> training data
- It has <u>explicit syntax</u> and <u>executable feedback</u> (does it run? does it pass?)
- The <b>first breakout product</b> was code autocomplete — *Codex / Copilot*
- <mark>Vibe coding</mark> brought *non-developers* to produce working software
  - Lovable, Cursor, ...
- A wave of <b>assistants &amp; coding agents</b> now help professionals daily

</v-clicks>

<div v-click class="mt-3 card p-3" style="border-left:4px solid #0f9d6b">
<div class="text-sm" style="color:#3c5168">
Everything where the model writes or reasons about code with you is collected under <mark>AI-Assisted Coding</mark>.
</div>
</div>

</div>

::right::

<div class="figure mt-2">

![GitHub Copilot](./assets/copilot.png)

</div>
<div class="cap">The first mass-market AI coding product.</div>

---
layout: center
class: text-left
---

<div class="kicker">Part II</div>

# <span class="gradient-text">AI Engineering</span>

<p class="mt-3 text-lg" style="color:#51657a">Software engineering for applications built on foundation models</p>


---

## <span class="accent">Anatomy of an AI application</span>

<LayerStack class="mt-3" :items="[
  { name: 'Application', desc: 'The product feature & domain logic that wraps the model.', color: '#0284c7' },
  { name: 'Generative AI interaction', desc: 'Prompting, roles (system/user), structured requests.', color: '#0a91c7' },
  { name: 'Marshalling input / output', desc: 'Domain objects → text → domain objects, with validation.', color: '#0e9bb8' },
  { name: 'Managing the environment', desc: 'Providers, local models, config, cost, latency, secrets.', color: '#7c3aed' },
  { name: 'Managing memory', desc: 'Short-term conversation state & long-term knowledge.', color: '#9333ea' },
  { name: 'Design patterns', desc: 'RAG & agents — composing models, data and tools.', color: '#0f9d6b' },
]" />

---

## <span class="accent">Generative AI interaction</span>

<div class="grid grid-cols-2 gap-5 mt-2">

<div>

The unit of interaction is a <mark>structured conversation</mark> (typically :)).

<v-clicks>

- <b>System</b> message — role, constraints, persona
- <b>User</b> message — the concrete request
- <b>Assistant</b> message — model output (and tool calls)
- Things to tune: <u>temperature</u>, <u>max tokens</u>, <u>top-p</u>, streaming

</v-clicks>

<div v-click class="text-sm mt-3" style="color:#3c5168">
A framework (for example <b>LangChain4j</b>) gives a <em>unified, type-safe</em> API over providers.
</div>

</div>

<div>

```scala {all|1-3|5-8|all}
// A declarative "AI Service": an interface,
// implemented by an LLM-backed runtime.
trait SentimentAnalyzer:
  @UserMessage("Is {{it}} positive?")
  def analyze(text: String): Boolean

val analyzer = AiServices.builder(classOf[SentimentAnalyzer])
  .chatModel(model)        // swap provider here
  .build()

analyzer.analyze("Scala is great!") // true
```

<div v-click="4" class="text-xs mt-2" style="color:#51657a">
The framework builds the prompt, calls the model, and maps the answer to <code>Boolean</code>.
</div>

</div>

</div>

---

## <span class="accent">Marshalling input &amp; output</span>


<div class="pr-4 mt-2">

<div class="kicker mb-1">The gap to bridge</div>

Structured <b>domain models</b> ⇄ unstructured <b>natural language</b>.

<v-clicks>

- <b>Input</b>: render app state → prompt (builders / templates)
- <b>Output</b>: parse free text → typed data (JSON, regex, parsers)
- <u>Structured output</u>: constrain the model to a *schema*
- <u>Resilience</u>: validate, retry, and provide safe fallbacks

</v-clicks>

</div>


<div v-click class="card p-4 mt-2" style="border-left:4px solid #d97a0a">
<div class="font-bold mb-1">Plan for invalid output</div>
<p class="text-sm" style="color:#3c5168">
Because generation is non-deterministic, the model may return malformed data or
break the expected format. The application <b>checks the response against a schema</b>,
<b>retries</b> when it fails, and falls back to a <u>safe default</u> so the overall
system stays reliable.
</p>
</div>

::bottom::

<div v-click class="mt-4 text-center text-sm" style="color:#3c5168">
In practice: <b>validate</b> every model response before your code depends on it.
</div>

---
layout: two-cols-header
---

## <span class="accent">Managing the environment</span>

::left::

<div class="pr-4 mt-2">

<div class="kicker mb-1">Where does the model run?</div>

<v-clicks>

- <b>Providers</b> (API): OpenAI, Anthropic, Google… — pay per *token*
- <b>Local</b> (Ollama, vLLM): privacy, control, zero marginal cost
- <u>Quantization</u> makes 7B–70B models fit on real hardware
- Pick on: capability · cost · latency · privacy · governance

</v-clicks>

<div v-click class="mt-3 text-sm" style="color:#3c5168">
Because the ecosystem changes fast, treat the environment as a <em>dependency</em> - isolate it behind an interface, so you can <mark>swap models in one line</mark>.
</div>

</div>

::right::

<div class="figure mt-2">

![LLM provider architecture](./assets/llm-provider.png)

</div>
<div class="cap">A provider exposes a unified interface over hosting, runtime &amp; API.</div>

---
layout: two-cols-header
---

## <span class="accent">Managing memory</span>

::left::

<div class="pr-4 mt-2">

<div class="mb-2 text-sm" style="color:#3c5168">
Memory <b>≠</b> History — history is a raw transcript; memory is a <u>curated</u> subset injected into context.
</div>

<div v-click class="card p-3 mb-2" style="border-top:3px solid #0a91c7">
<div class="font-bold">Short-term</div>
<div class="text-sm" style="color:#3c5168">Working / conversation state in the <u>context window</u>: recent turns, current task.  <em>Volatile</em>.</div>
</div>

<div v-click class="card p-3" style="border-top:3px solid #7c3aed">
<div class="font-bold">Long-term</div>
<div class="text-sm" style="color:#3c5168">Persistent knowledge in an external <u>vector store</u>. Retrieved on demand. <em>Durable</em>.</div>
</div>

</div>

::right::

<div class="figure mt-2 px-3">

![RAG](./assets/rag.png)

</div>
<div class="cap">Long-term memory is typically realized via Retrieval-Augmented Generation.</div>

---

## <span class="accent">Design pattern · RAG</span>

<div class="text-sm mb-1" style="color:#3c5168">Ground answers in your data: <b>retrieve</b> relevant context, then <b>generate</b>.</div>

<RagPipeline class="mt-6" />

---

## <span class="accent">Design pattern · Agents</span>

<div class="grid grid-cols-2 gap-4 items-center">

<div>

An <mark>agent</mark> *perceives*, *decides*, *acts*, and *remembers* — in a loop, toward a goal.

<v-clicks>

- <b>Reasoning layer</b> — the LLM plans actions
- <b>Action layer</b> — *tools* reach the outside world
- <b>Continuity layer</b> — memory across steps
- <b>Control layer</b> — orchestration turns text → execution

</v-clicks>

<div v-click class="text-sm mt-2" style="color:#3c5168">
Spectrum: <u>workflows</u> (deterministic paths) → <u>pure agents</u> (LLM decides next step).
</div>

</div>

<div>
<AgentLoop />
</div>

</div>

---

## <span class="accent">On agents · Tools</span>

<div class="grid grid-cols-2 gap-5 mt-1">

<div>

A <mark>tool</mark> is a callable resource *outside* the model — a <u>contract</u>:

<v-clicks>

- <b>Name</b> — which capability exists
- <b>Description</b> — *when* to use it
- <b>Input schema</b> — valid arguments
- <b>Output schema</b> — interpretable results

</v-clicks>

<div v-click class="text-sm mt-3" style="color:#3c5168">
Tools add <b>grounding</b>, <b>capability</b>, <b>real-world I/O</b> &amp; <b>observability</b>.
Modern models call them natively (<em>function calling</em>, ReAct loop).
</div>

</div>

<div>

```scala {all|1-4|6-9|all}
class Calculator:
  @Tool("Sum two numbers")
  def sum(a: Double, b: Double) = a + b
  // name + schema auto-generated

val agent = AiServices.builder(classOf[MathAgent])
  .chatModel(model)
  .tools(new Calculator)   // attach capability
  .build()

agent.calculate("sum of 5 and 7") // 12.0
```

<div v-click="3" class="text-xs mt-2" style="color:#51657a">
The model emits a <u>typed call</u>; the runtime executes it and feeds the result back.
</div>

</div>

</div>

---

## <span class="accent">Tools in action</span>

<div class="text-sm mb-2" style="color:#3c5168">The orchestration layer turns <u>language</u> into execution and back into <u>context</u>.</div>

<div class="figure mt-1 px-40">

![Tool call sequence](./assets/tool-llm-sequence.png)

</div>
<div class="cap">User → proxy → LLM → tool → observation → answer: a single ReAct step.</div>


---
layout: center
class: text-left
---

<div class="kicker">Part III</div>

# <span class="gradient-text">AI-Assisted Coding</span>

<p class="mt-3 text-lg" style="color:#51657a">When the model writes and reasons about code alongside you</p>


---

## <span class="accent">Vibe coding — a new term</span>

<div class="mt-3">

> &ldquo;There's a new kind of coding I call <b>vibe coding</b>, where you fully give in to the vibes,
> embrace exponentials, and <b>forget that the code even exists</b>.&rdquo;

<div class="text-sm mt-1" style="color:#51657a">— Andrej Karpathy, February 2025</div>

</div>

<div class="grid grid-cols-2 gap-6 mt-6">

<div v-click class="card p-4" style="border-left:4px solid #0f9d6b">
<div class="font-bold mb-1">What it unlocks</div>
<p class="text-sm" style="color:#3c5168">
Anyone can describe an idea and get working software. It <mark>democratizes</mark> building —
prototypes, scripts, weekend apps — for people who could never code before.
</p>
</div>

<div v-click class="card p-4" style="border-left:4px solid #d97a0a">
<div class="font-bold mb-1">The catch</div>
<p class="text-sm" style="color:#3c5168">
You stop reading the diff. Fine for throwaway work — <b>dangerous</b> when the
software is your <em>product</em> and must be maintained, secured, and trusted.
</p>
</div>

</div>

---

## <span class="accent">Levels of assistance</span>

<AutonomyLadder class="mt-3" />

<div v-click class="mt-3 text-center text-sm" style="color:#3c5168">
Higher autonomy = more leverage <b>and</b> more need for <u>verification &amp; guardrails</u>.
</div>

---

## <span class="accent">Vibe coding vs professional engineering</span>

<VibeSpectrum class="mt-2" />

<div v-click class="mt-2 text-center text-sm" style="color:#3c5168">
It's a <mark>spectrum</mark>, not a binary — choose your position per task, deliberately.
</div>


---

## <span class="accent">Patterns of interaction</span>

<div class="text-sm mb-3" style="color:#3c5168">Who writes what? Deliberately split the work to keep a <u>human check</u> in the loop.</div>

<PatternGrid :items="[
  { title: 'AI writes code', color: '#0a91c7', ai: 'Implements the feature', you: 'Write the tests & review behaviour', note: 'You specify intent through tests — the executable check.' },
  { title: 'AI writes tests', color: '#7c3aed', ai: 'Generates test cases & edge cases', you: 'Write the implementation', note: 'Great for coverage; you still judge what is correct.' },
  { title: 'Pair / chat', color: '#0f9d6b', ai: 'Suggests, explains, refactors live', you: 'Drive, decide, integrate', note: 'Tight loop — best for exploration & learning.' },
  { title: 'Spec → agent', color: '#d97a0a', ai: 'Plans & executes from a written spec', you: 'Write the spec, verify the result', note: 'Highest leverage; demands the clearest intent.' },
]" />



---


## <span class="accent">Recommended reading</span>

<div class="text-sm mb-3" style="color:#3c5168">Three books this lecture draws on </div>

<div class="grid grid-cols-3 gap-5">

<div v-click class="card p-3" style="border-top:4px solid #7c3aed">
<div class="bookcover mx-auto" style="width:96px">

![AI Engineering](./assets/book-huyen.png)

</div>
<div class="text-center mt-2">
<div class="font-bold text-sm">AI Engineering</div>
<div class="text-xs" style="color:#51657a"><b>Chip Huyen</b> · O'Reilly, 2025</div>
</div>
<p class="text-xs mt-2" style="color:#3c5168">The <mark>AI Engineering</mark> half: foundation models, I/O, RAG, agents, and <u>evaluation</u>.</p>
</div>

<div v-click class="card p-3" style="border-top:4px solid #0f9d6b">
<div class="bookcover mx-auto" style="width:96px">

![Generative AI Design Patterns](./assets/book-lakshmanan.png)

</div>
<div class="text-center mt-2">
<div class="font-bold text-sm">Generative AI Design Patterns</div>
<div class="text-xs" style="color:#51657a"><b>Lakshmanan &amp; Hapke</b> · O'Reilly, 2025</div>
</div>
<p class="text-xs mt-2" style="color:#3c5168">Reusable <mark>design patterns</mark> — <u>RAG</u>, tools, and agentic workflows.</p>
</div>

<div v-click class="card p-3" style="border-top:4px solid #d97a0a">
<div class="bookcover mx-auto" style="width:96px">

![Beyond Vibe Coding](./assets/book-osmani.png)

</div>
<div class="text-center mt-2">
<div class="font-bold text-sm">Beyond Vibe Coding</div>
<div class="text-xs" style="color:#51657a"><b>Addy Osmani</b> · O'Reilly, 2025</div>
</div>
<p class="text-xs mt-2" style="color:#3c5168">The <mark>AI-Assisted Coding</mark> half: from vibe coding to <u>owning</u> AI-written code.</p>
</div>

</div>

---
layout: center
class: text-center
---

# Thank you

<p class="text-lg mt-2" style="color:#3c5168">Generative AI and Code Development </p>

<div class="mt-6 flex gap-3 justify-center flex-wrap text-sm">
  <span class="chip" style="border:1px solid var(--line)">Engineer the AI</span>
  <span class="chip" style="border:1px solid var(--line)">Code with the AI</span>
  <span class="chip" style="border:1px solid var(--line)">Own &amp; verify the result</span>
</div>

<div class="mt-8 text-sm" style="color:#51657a">
Gianluca Aguzzi · <a href="mailto:gianluca.aguzzi@unibo.it">gianluca.aguzzi@unibo.it</a> · Università di Bologna
</div>

<div class="mt-3 text-xs" style="color:#8395a6">
Demos &amp; code: <a href="https://github.com/cric96/asmd-llm-code">github.com/cric96/asmd-llm-code</a>
</div>
