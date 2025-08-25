<template>
	<RoundList v-if="rounds.length" id="roundList">
		<RoundCard
			v-for="round in rounds"
			id="round-item"
			:key="round.order"
			:is-result-card="isResultCard"
			:round="round"
		/>
	</RoundList>
</template>

<script lang="ts" setup>
	import { css, styled } from '@vue-styled-components/core';
	import type { Round as RoundType } from '../types/round.ts';
	import RoundCard from '../components/RoundCard.vue';
	import { watch } from 'vue';
	
	interface Props {
		rounds: RoundType[];
		currentRound: number;
		isResultCard: boolean;
	}
	
	const { currentRound } = defineProps<Props>();
	
	watch(() => currentRound, (newVal) => {
		const parentEl = document.getElementById('roundList');
		const el = document.getElementById('round-item');
		
		parentEl?.scrollTo({
			top: (el?.scrollHeight ?? 0) * (newVal - 1),
			left: 0,
			behavior: 'smooth',
		});
	});
	
	/** Styles */
	const RoundList = styled('div')`
		${() => css`
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: flex-start;
			overflow: auto;
			width: 100%;
			height: 100%;
			z-index: 12;
		`}
	`;
</script>