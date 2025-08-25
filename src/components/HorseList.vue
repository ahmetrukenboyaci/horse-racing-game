<template>
	<HorsesContainer v-if="horses.length">
		<HorsesHeader>
			<HorsesTitle>
				Horses ({{ horses.length }})
			</HorsesTitle>
			<Column>Con</Column>
			<Column>Pow</Column>
		</HorsesHeader>
		<Horses>
			<HorseCard
				v-for="horse in horses"
				:key="horse.name"
				:horse="horse"
			/>
		</Horses>
	</HorsesContainer>
</template>

<script lang="ts" setup>
	import { css, styled } from '@vue-styled-components/core';
	import type { Horse } from '../types/horse.ts';
	import HorseCard from '../components/HorseCard.vue';
	
	interface Props {
		horses: Horse[];
	}
	
	defineProps<Props>();
	
	/** Styles */
	const HorsesContainer = styled('div')`
		${({ theme: { convertToVW } }) => css`
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: center;
			width: 100%;
			border-right: ${convertToVW(1)} solid white;
			overflow: hidden;
			height: 100%;
			transition: max-height .5s;
			z-index: 12;
		`}
	`;
	
	const HorsesHeader = styled('div')`
		${({ theme: { convertToVW } }) => css`
			display: grid;
			grid-template-columns: calc(100% - ${convertToVW(60)}) ${convertToVW(30)} ${convertToVW(30)};
			border-bottom: ${convertToVW(1)} solid #535bf2;
			width: 100%;
			padding: ${convertToVW(8)} ${convertToVW(12)};
			
			font-family: 'DS-Digital', sans-serif;
			font-size: ${convertToVW(20)};
			text-align: left;
			line-height: 1.2;
			color: #535bf2;
		`}
	`;
	
	const HorsesTitle = styled('div')`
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