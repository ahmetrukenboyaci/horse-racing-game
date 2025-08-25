<template>
	<Fence :bottom="bottom">
		<HorizontalLine v-for="n in horizontalLineCount" :key="n" />
		<VerticalLinesWrapper>
			<VerticalLine v-for="n in verticalLineCount" :key="n" :heightFactor="horizontalLineCount" />
		</VerticalLinesWrapper>
	</Fence>
</template>

<script lang="ts" setup>
	import { css, styled } from '@vue-styled-components/core';
	
	interface Props {
		bottom?: boolean;
		horizontalLineCount?: number;
		verticalLineCount?: number;
	}
	
	const { bottom = false, horizontalLineCount = 4, verticalLineCount = 10 } = defineProps<Props>();
	
	/** Styles */
	
	const Fence = styled('div', { bottom: Boolean })`
		${({ theme: { convertToVH }, bottom }) => css`
			position: relative;
			width: 100%;
			
			${bottom
				? css`
					z-index: 1;
					transform: translateY(${convertToVH(-31)});
				`
				: css`
					transform: translateY(${convertToVH(-6)});
				`}
		`}
	`;
	
	const HorizontalLine = styled('div')`
		${({ theme: { convertToVH } }) => css`
			width: 100%;
			height: ${convertToVH(3)};
			background: saddlebrown;
			margin-top: ${convertToVH(4)};
			transform: translateY(${convertToVH(-18)});
		`}
	`;
	
	const VerticalLinesWrapper = styled('div')`
		${() => css`
			display: flex;
			justify-content: space-between;
			position: absolute;
			width: 100%;
			left: 0;
			top: 0;
		`}
	`;
	
	const VerticalLine = styled('div', { heightFactor: Number })`
		${({ theme: { convertToVW, convertToVH }, heightFactor = 4 }) => css`
			width: ${convertToVW(4)};
			height: ${convertToVH(heightFactor * 7)};
			background: saddlebrown;
			margin-top: ${convertToVH(4)};
			transform: translateY(${convertToVH(-25)});
		`}
	`;
</script>