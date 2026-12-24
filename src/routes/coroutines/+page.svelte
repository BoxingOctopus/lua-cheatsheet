<script>
	import PageHeader from '#lib/PageHeader.svelte';
	import Seo from '#lib/Seo.svelte';
	import Sample from '#lib/Sample.svelte';
	import Callout from '#lib/Callout.svelte';
	import CoroutineStates from '#lib/diagrams/CoroutineStates.svelte';
	import ResumeYield from '#lib/diagrams/ResumeYield.svelte';
</script>

<Seo title="Coroutines" description="Lua coroutines: states, passing values with resume and yield, generators, pipelines and a small scheduler." />

<PageHeader title="Coroutines">
	A coroutine is a function that can pause in the middle and carry on later. Only one runs at a time and it decides when to stop, so there are no locks and no races.
</PageHeader>

<main id="main" class="wrap">
	<section class="section" id="states">
		<h2>The four states</h2>
		<CoroutineStates />
	</section>
	<section class="section" id="values">
		<h2>Passing values</h2>
		<ResumeYield />
		<Sample name="co-basic" title="The same exchange in code" />
	</section>
	<section class="section" id="generators">
		<h2>Generators and pipelines</h2>
		<div class="cards">
			<Sample name="co-generator" title="Fibonacci generator" />
			<Sample name="co-pipeline" title="Filter a stream" />
		</div>
	</section>
	<section class="section" id="scheduler">
		<h2>Taking turns</h2>
		<p class="intro">Game scripts and event loops work this way: each task yields when it has nothing to do, and a loop resumes them.</p>
		<Sample name="co-scheduler" title="A round-robin scheduler" />
	</section>
	<section class="section" id="errors">
		<h2>Errors</h2>
		<Sample name="co-error" title="resume returns errors, wrap raises them" />
		<Callout kind="warn"><p>Ignoring what <code>resume</code> returns hides every error inside the coroutine. Wrap it in <code>assert</code> if you have no better plan.</p></Callout>
	</section>
</main>
