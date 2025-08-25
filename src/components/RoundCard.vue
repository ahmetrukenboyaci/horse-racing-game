<template>
	<RoundContainer v-if="round">
		<RoundHeader :isResultCard="isResultCard">
			<RoundTitle>
				{{ isResultCard ? 'Results' : '' }} Round {{ round.order }} ({{ round.length }}m)
			</RoundTitle>
			<Column>
				Pos
			</Column>
			<Column v-if="isResultCard">
				Time
			</Column>
		</RoundHeader>
		<Horses>
			<ResultCard
				v-for="(result, i) in round.result"
				v-if="isResultCard"
				:key="result.horseName"
				:position="i"
				:result="result"
			/>
			<HorseCard
				v-for="horse in round.horses"
				v-else
				:key="horse.name"
				:horse="horse"
				:round-card="true"
				:round-length="round.status === RoundStatus.RACING ? round.length : 0"
			/>
		</Horses>
	</RoundContainer>
</template>

<script lang="ts" setup>
	import { css, styled } from '@vue-styled-components/core';
	import type { Round } from '../types/round.ts';
	import { RoundStatus } from '../types/round.ts';
	import HorseCard from '../components/HorseCard.vue';
	import ResultCard from '../components/ResultCard.vue';
	
	interface Props {
		round: Round;
		isResultCard: boolean;
	}
	
	defineProps<Props>();
	
	/** Styles */
	const RoundContainer = styled('div')`
		${({ theme: { convertToVW } }) => css`
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: center;
			width: 100%;
			border-right: ${convertToVW(1)} solid white;
			transition: max-height .5s;
			z-index: 12;
		`}
	`;
	
	const RoundHeader = styled('div', { isResultCard: Boolean })`
		${({ theme: { convertToVW }, isResultCard }) => css`
			display: grid;
			border-bottom: ${convertToVW(1)} solid #535bf2;
			width: 100%;
			padding: ${convertToVW(8)} ${convertToVW(12)};
			
			${isResultCard
				? css`
					grid-template-columns: calc(100% - ${convertToVW(80)}) ${convertToVW(30)} ${convertToVW(30)};
				`
				: css`
					grid-template-columns: calc(100% - ${convertToVW(30)}) ${convertToVW(30)};
				`
			}
			
			font-family: 'DS-Digital', sans-serif;
			font-size: ${convertToVW(20)};
			line-height: 1.2;
			text-align: left;
			color: #535bf2;
		`}
	`;
	
	const RoundTitle = styled('div')`
		${() => css`
			display: flex;
			justify-content: space-between;
			align-items: center;
		`}
	`;
	
	const Column = styled('div')`
		${({ theme: { convertToVW } }) => css`
			font-size: ${convertToVW(16)};
			line-height: 1.2;
			color: #535bf2;
		`}
	`;
	
	const Horses = styled('div')`
		${({ theme: { convertToVW } }) => css`
			display: grid;
			grid-template-columns: auto;
			width: 100%;
			overflow: scroll;
			gap: ${convertToVW(12)};
			padding: ${convertToVW(12)};
			transition: opacity .5s linear;
		`}
	`;
</script>