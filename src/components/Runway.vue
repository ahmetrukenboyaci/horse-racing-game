<template>
	<Hippodrome>
		<Spotlights :left="true" :src="SpotlightsImage" />
		<Spotlights :src="SpotlightsImage" />
		<Stands :src="StandsImage" alt="stands" />
		<Sand />
		<Runway>
			<Fence :vertical-line-count="20" />
			<Lane v-for="i in 10" :key="i">
				<HorseAnimation v-if="horses[i - 1]" :horse="horses[i - 1]" />
				<StartLine v-if="roundLength" />
				<FinishLine v-if="roundLength" :location="roundLength" />
				<FinishText v-if="roundLength" :location="roundLength">
					{{ finishText[i - 1] }}
				</FinishText>
			</Lane>
			<Fence :bottom="true" :vertical-line-count="20" />
		</Runway>
	</Hippodrome>
</template>

<script lang="ts" setup>
	import Fence from './Fence.vue';
	import { css, styled } from '@vue-styled-components/core';
	import HorseAnimation from './HorseAnimation.vue';
	import type { Horse } from '../types/horse.ts';
	import StandsImage from '../assets/images/stands.png';
	import SpotlightsImage from '../assets/images/spotlights.png';
	import { computed } from 'vue';
	
	interface Props {
		horses?: Horse[];
		roundLength?: number;
	}
	
	const { horses = [], roundLength = 0 } = defineProps<Props>();
	
	const finishText = computed(() => `${roundLength}meters`);
	
	/** Styles */
	const Hippodrome = styled('div')`
		${() => css`
			position: fixed;
			width: 100%;
			bottom: 0;
		`}
	`;
	
	const Spotlights = styled('img', { left: Boolean })`
		${({ left }) => css`
			position: fixed;
			top: 0;
			width: 25%;
			z-index: -1;
			
			${left
				? css`
					left: 0;
					transform: rotate3d(0, 1, 0,
					180deg);
				`
				: css`
					right: 0;
				`
			}
		`}
	`;
	
	const Stands = styled('img')`
		${() => css`
			width: 100%;
			z-index: 1;
		`}
	`;
	
	const Sand = styled('div')`
		${({ theme: { convertToVH } }) => css`
			position: absolute;
			bottom: 0;
			height: ${convertToVH(600)};
			width: 100%;
			background: #8d745d;
			--clip: #59443b;
			
			&:before, &:after {
				content: "";
				position: absolute;
				width: 100%;
				height: 100%;
				background: repeating-conic-gradient(#0003 0.000001%, #fff0 .00005%, #fff0 .00035%, #fff0 .00005%), repeating-conic-gradient(#fff2 0.00002%, #fff0 .00008%, #fff0 .0008%, #fff0 .00008%);
				opacity: 0.75;
				filter: blur(1px);
			}
			
			&:after {
				transform: rotate(180deg) scale(5);
				filter: none;
			}
		`}
	`;
	
	const Runway = styled('div')`
		${({ theme: { convertToVH } }) => css`
			width: 100%;
			margin-top: ${convertToVH(36)};
		`}
	`;
	
	const Lane = styled('div')`
		${({ theme: { convertToVH } }) => css`
			position: relative;
			transform: translateY(-50%);
			display: flex;
			height: ${convertToVH(50)};
			width: 100%;
			background: green;
			
			&:nth-child(2n) {
				background: darkgreen;
				
				${FinishLine} {
					background: black;
				}
				
				${FinishText} {
					color: white;
				}
			}
		`}
	`;
	
	const StartLine = styled('div')`
		${({ theme: { convertToVW, convertToVH } }) => css`
			position: absolute;
			bottom: ${convertToVH(0)};
			left: ${convertToVW(80)};
			width: ${convertToVW(3)};
			height: ${convertToVH(50)};
			background: white;
		`}
	`;
	
	const FinishLine = styled('div', { location: Number })`
		${({ theme: { convertToVW, convertToVH }, location }) => css`
			position: absolute;
			bottom: ${convertToVH(0)};
			left: ${convertToVW((location ?? 0) * 0.70)};
			width: ${convertToVW(50)};
			height: ${convertToVH(50)};
			background: white;
		`}
	`;
	
	const FinishText = styled('div', { location: Number })`
		${({ theme: { convertToVW, convertToVH }, location }) => css`
			transform: rotate(90deg);
			position: absolute;
			display: flex;
			justify-content: center;
			align-items: center;
			bottom: ${convertToVH(0)};
			left: ${convertToVW((location ?? 0) * 0.70)};
			width: ${convertToVW(50)};
			height: ${convertToVH(50)};
			
			font-size: ${convertToVH(24)};
			font-weight: bold;
			text-transform: uppercase;
			color: black;
		`}
	`;
</script>