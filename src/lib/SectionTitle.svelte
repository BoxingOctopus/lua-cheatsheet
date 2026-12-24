<script>
	import MoonPhase from './MoonPhase.svelte';
	/** @type {{ title: string, index: number, total: number }} */
	let { title, index, total } = $props();
</script>

<h2 class="section-title"><MoonPhase {index} {total} size={24} />{title}</h2>
