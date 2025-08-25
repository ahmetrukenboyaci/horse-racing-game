<template>
	<Runway v-if="rounds.length <= 0" />
	<RoundsWrapper v-for="round in rounds" :key="round.order">
		<Round v-if="round.order === currentRound">
			<Runway :horses="round.horses" :round-length="round.length" />
		</Round>
	</RoundsWrapper>
</template>

<script lang="ts" setup>
	import { css, styled } from '@vue-styled-components/core';
	import Runway from './Runway.vue';
	import type { Round } from '../types/round.ts';
	
	interface Props {
		rounds: Round[];
		currentRound: number;
	}
	
	defineProps<Props>();
	
	/** Styles */
	
	const RoundsWrapper = styled('div')`
		${() => css`
			position: absolute;
			bottom: 0;
			width: 100%;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: flex-start;
		`}
	`;
	
	const Round = styled('div')`
		${() => css`
			position: relative;
			width: 100%;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: flex-start;
		`}
	`;
</script>