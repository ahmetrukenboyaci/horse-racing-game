<template>
	<ResultContainer>
		<ResultColor>
			<Rectangle :color="result.horseColor" />
		</ResultColor>
		<ResultContent>
			<ResultName>{{ result.horseName }}</ResultName>
			<ResultStat>{{ position + 1 }}</ResultStat>
			<ResultStat>{{ time }}</ResultStat>
		</ResultContent>
	</ResultContainer>
</template>

<script lang="ts" setup>
	import type { Result } from '../types/result.ts';
	import { css, styled } from '@vue-styled-components/core';
	import { computed } from 'vue';
	import moment from 'moment';
	
	interface Props {
		result: Result;
		position: number;
	}
	
	const { result } = defineProps<Props>();
	
	const { finishTime, startTime } = result;
	
	const timeObject = computed(() => moment(finishTime - startTime).toObject());
	
	const time = computed(() => `${
		timeObject.value.seconds.toString().padStart(2, '0')
	}:${
		timeObject.value.milliseconds.toString().padStart(3, '0')
	}`);
	
	/** Styles */
	const ResultContainer = styled('div')`
		${({ theme: { convertToVW } }) => css`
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
		`}
	`;
	
	const ResultColor = styled.div`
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
	
	const ResultContent = styled.div`
		${({ theme: { convertToVW } }) => css`
			position: relative;
			display: grid;
			text-align: left;
			grid-template-columns: calc(100% - ${convertToVW(80)}) ${convertToVW(30)} ${convertToVW(30)};
		`}
	`;
	
	const ResultName = styled.div`
		${({ theme: { convertToVW } }) => css`
			font-family: 'DS-Digital', sans-serif;
			font-size: ${convertToVW(16)};
			white-space: nowrap;
			color: #fff;
		`}
	`;
	
	const ResultStat = styled('div')`
		${({ theme: { convertToVW } }) => css`
			font-family: 'DS-Digital', sans-serif;
			font-size: ${convertToVW(16)};
			color: #fff;
		`}
	`;
</script>