<template>
	<TVUnit>
		<Controls>
			<Clock />
			<ButtonContainer @click="race.generateHorses">
				<Button />
				<ButtonText>Generate</ButtonText>
			</ButtonContainer>
			<ButtonContainer :disabled="!isRaceAvailable" @click="race.generateRounds">
				<Button />
				<ButtonText>Schedule</ButtonText>
			</ButtonContainer>
			<ButtonContainer :disabled="race.isAutoPlayOn || !isRaceStarted" @click="race.startRound">
				<Button />
				<ButtonText>Next Round</ButtonText>
			</ButtonContainer>
			<ButtonContainer :disabled="!isRaceReady" @click="race.startRace">
				<Button />
				<ButtonText>Start</ButtonText>
			</ButtonContainer>
			<ButtonContainer>
				<input v-model="isAutoPlayOnRef" type="checkbox" value="a" />
				<ButtonText>
					Auto-play
				</ButtonText>
			</ButtonContainer>
		</Controls>
		<Screen>
			<HorseList :horses="race.horses" />
			<ErrorMessage v-if="isRaceUnavailable">
				There is not enough available horses!
				<br />
				<br />
				Try to re-generate!
			</ErrorMessage>
			<InfoMessage v-else-if="isRaceAvailable && !isRaceStarted">
				Horses are ready!
				<br />
				<br />
				Turn on schedule button!
			</InfoMessage>
			<RoundList
				v-if="!isRaceUnavailable"
				:current-round="race.currentRound"
				:is-result-card="false"
				:rounds="race.rounds"
			/>
			<RoundList
				v-if="!isRaceUnavailable"
				:current-round="race.currentRound"
				:is-result-card="true"
				:rounds="race.rounds"
			/>
		</Screen>
	</TVUnit>
</template>

<script lang="ts" setup>
	import { css, styled } from '@vue-styled-components/core';
	import { computed, onMounted, ref, watch } from 'vue';
	import ClockIcon from './icons/ClockIcon.vue';
	import HorseList from './HorseList.vue';
	import RoundList from './RoundList.vue';
	import { RaceStatus } from '../types/race.ts';
	import { useRaceStore } from '../stores/race.ts';
	
	const race = useRaceStore();
	
	const isAutoPlayOnRef = ref(race.isAutoPlayOn);
	
	onMounted(() => {
		race.generateHorses();
	});
	
	watch(isAutoPlayOnRef, (newVal) => race.setAutoPlay(newVal));
	
	const isRaceAvailable = computed(() => race.status === RaceStatus.READY_TO_SCHEDULE);
	const isRaceReady = computed(() => race.status === RaceStatus.READY_TO_RACE);
	const isRaceUnavailable = computed(() => race.status === RaceStatus.NOT_AVAILABLE);
	const isRaceStarted = computed(() => race.status === RaceStatus.RACING);
	
	/** Styles */
	const TVUnit = styled('div')`
		${({ theme: { convertToVW, convertToVH } }) => css`
			position: fixed;
			display: grid;
			grid-template-columns: 16% 84%;
			background: #5a5656;
			border-radius: ${convertToVW(4)};
			border: ${convertToVW(2)} solid #0a0a0a;
			box-shadow: 0 ${convertToVW(7)} ${convertToVW(13)} #0a0a0a;
			top: ${convertToVH(10)};
			left: 50%;
			transform: translateX(-50%);
			padding: ${convertToVW(12)};
			gap: ${convertToVW(12)};
			width: ${convertToVW(1000)};
			height: ${convertToVW(360)};
			z-index: 12;
		`}
	`;
	
	const Controls = styled('div')`
		${({ theme: { convertToVW } }) => css`
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			align-items: center;
			gap: ${convertToVW(6)};
		`}
	`;
	
	const Clock = styled(ClockIcon)`
		${({ theme: { convertToVW } }) => css`
			width: ${convertToVW(100)};
			height: ${convertToVW(100)};
		`}
	`;
	
	const Screen = styled('div')`
		${({ theme: { convertToVW } }) => css`
			display: grid;
			grid-template-columns: 30% 25% 45%;
			width: ${convertToVW(808)};
			border-radius: ${convertToVW(4)};
			background: black;
			overflow: hidden;
		`}
	`;
	
	const ButtonContainer = styled('div', { disabled: Boolean })`
		${({ theme: { convertToVW }, disabled }) => css`
			display: grid;
			grid-template-columns: ${convertToVW(40)} auto;
			align-items: center;
			width: 100%;
			gap: ${convertToVW(6)};
			cursor: pointer;
			
			${disabled ?
				css`
					filter: grayscale(1);
					pointer-events: none;
					
					${ButtonText} {
						color: gray !important;
					}
				` : css`
					pointer-events: auto;
				`
			};
			
			&:hover {
				${Button} {
					transform: rotate(45deg);
					border-color: green;
				}
				
				${ButtonText} {
					color: green;
				}
			}
			
			&:active {
				${Button} {
					transform: rotate(-45deg);
				}
			}
		`}
	`;
	
	const Button = styled('button')`
		${({ theme: { convertToVW } }) => css`
			width: ${convertToVW(30)};
			height: ${convertToVW(30)};
			padding: 0;
			border-radius: 50%;
			border: ${convertToVW(3)} dashed #363636;
			box-shadow: 0 0 ${convertToVW(12)} black;
			transition: transform 0.5s linear;
			outline: none !important;
		`}
	`;
	
	const ButtonText = styled('div')`
		${({ theme: { convertToVW } }) => css`
			font-size: ${convertToVW(20)};
			font-family: 'DS-Digital', sans-serif;
			color: white;
			text-transform: uppercase;
			text-align: left;
		`}
	`;
	
	const ErrorMessage = styled('div')`
		${({ theme: { convertToVW } }) => css`
			width: 100%;
			height: 100%;
			display: flex;
			justify-content: center;
			align-items: center;
			
			font-size: ${convertToVW(24)};
			font-family: 'DS-Digital', sans-serif;
			text-align: center;
			color: red;
		`}
	`;
	
	const InfoMessage = styled('div')`
		${({ theme: { convertToVW } }) => css`
			width: 100%;
			height: 100%;
			display: flex;
			justify-content: center;
			align-items: center;
			
			font-size: ${convertToVW(24)};
			font-family: 'DS-Digital', sans-serif;
			text-align: center;
			color: green;
		`}
	`;
</script>