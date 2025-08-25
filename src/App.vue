<script lang="ts" setup>
	import { ThemeProvider } from '@vue-styled-components/core';
	import { useRaceStore } from './stores/race.ts';
	import { useMetricConverter } from './composables/useMetricConverter.ts';
	import Controls from './components/Controls.vue';
	import Stadium from './components/Stadium.vue';
	
	const { convertToVW, convertToVH } = useMetricConverter();
	const race = useRaceStore();
</script>

<template>
	<ThemeProvider :theme="{ convertToVW, convertToVH }">
		<Controls />
		<Stadium :current-round="race.currentRound" :rounds="race.rounds" />
	</ThemeProvider>
</template>