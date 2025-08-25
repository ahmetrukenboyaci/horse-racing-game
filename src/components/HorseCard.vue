<template>
	<HorseContainer :racing="!roundCard && horse.status === HorseStatus.RACING">
		<HorseColor>
			<Rectangle :color="horse.color" />
		</HorseColor>
		<HorseContent v-if="roundCard">
			<HorseName>{{ horse.name }}</HorseName>
			<HorseStat>{{
					(horse.position / (roundLength ?? 0)) * 100 << 0
				}}%
			</HorseStat>
		</HorseContent>
		<HorseContent v-else>
			<HorseName>{{ horse.name }}</HorseName>
			<HorseStat :isHorseAvailable="isHorseAvailable">{{ horse.condition * 100 << 0 }}%</HorseStat>
			<HorseStat :isHorseAvailable="true">{{ horse.power * 100 << 0 }}%</HorseStat>
		</HorseContent>
	</HorseContainer>
</template>

<script lang="ts" setup>
	import type { Horse } from '../types/horse.ts';
	import { HorseStatus } from '../types/horse.ts';
	import { css, styled } from '@vue-styled-components/core';
	import { computed } from 'vue';
	
	interface Props {
		horse: Horse;
		roundLength?: number;
		roundCard?: boolean;
	}
	
	const { horse } = defineProps<Props>();
	
	const isHorseAvailable = computed(() => horse.condition > 0.2);
	
	/** Styles */
	const HorseContainer = styled('div', { racing: Boolean })`
		${({ theme: { convertToVW }, racing }) => css`
			position: relative;
			display: grid;
			grid-template-columns: ${convertToVW(20)} auto;
			align-items: center;
			gap: ${convertToVW(6)};
			width: 100%;
			
			@keyframes pulse-animation {
				0% {
					background: #3a3a3a;
				}
				50% {
					background: transparent;
				}
				100% {
					background: #3a3a3a;
				}
			}
			
			${racing
		? css`
					animation: pulse-animation 2s infinite;
				`
		: css`
					animation: none;
				`
	}
		`}
	`;
	
	const HorseColor = styled.div`
		${({ theme: { convertToVW } }) => css`
			display: flex;
			justify-content: center;
			align-items: center;
			width: ${convertToVW(20)};
			height: ${convertToVW(20)};
		`}
	`;
	
	const Rectangle = styled('div', { color: String })`
		${({ theme: { convertToVW }, color }) => css`
			width: ${convertToVW(20)};
			height: ${convertToVW(20)};
			background: ${color};
		`}
	`;
	
	const HorseContent = styled.div`
		${({ theme: { convertToVW } }) => css`
			position: relative;
			display: grid;
			text-align: left;
			grid-template-columns: ${convertToVW(130)} ${convertToVW(30)} ${convertToVW(30)} ${convertToVW(30)};
		`}
	`;
	
	const HorseName = styled.div`
		${({ theme: { convertToVW } }) => css`
			font-family: 'DS-Digital', sans-serif;
			font-size: ${convertToVW(16)};
			white-space: nowrap;
			color: #fff;
		`}
	`;
	
	const HorseStat = styled('div', { isHorseAvailable: Boolean })`
		${({ theme: { convertToVW }, isHorseAvailable = true }) => css`
			font-family: 'DS-Digital', sans-serif;
			font-size: ${convertToVW(16)};
			color: #fff;
			
			${isHorseAvailable
		? ``
		: css`
					color: red;
				`
	}
		`}
	`;
</script>