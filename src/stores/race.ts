import { defineStore } from 'pinia';
import {
	generateHorse,
	generateResults,
	generateRound,
	isHorseCountEnough,
	updateHorsePosition,
} from '../utils/race.ts';
import type { RaceState } from '../types/race.ts';
import { RaceStatus } from '../types/race.ts';
import type { Round } from '../types/round.ts';
import { RoundStatus } from '../types/round.ts';
import { HorseStatus } from '../types/horse.ts';

export const useRaceStore = defineStore('race', {
	state: (): RaceState => ({
		horses: [],
		rounds: [],
		roundsCount: 6,
		currentRound: 1,
		status: RaceStatus.NOT_READY,
		isAutoPlayOn: true,
	}),
	getters: {
		getHorses: (state) =>
			state.horses.filter((horse) => horse.condition > 0.2),
	},
	actions: {
		setAutoPlay(isAutoPlayOnValue: boolean) {
			this.isAutoPlayOn = isAutoPlayOnValue;
		},
		generateHorses() {
			const horsesCount = Math.floor(Math.random() * 20) + 1;

			this.horses = [];
			this.rounds = [];
			this.currentRound = 1;
			this.status = RaceStatus.NOT_READY;
			for (let i = 1; i <= horsesCount; i++) {
				this.horses.push(generateHorse(i));
			}

			if (isHorseCountEnough(this.horses)) {
				this.status = RaceStatus.READY_TO_SCHEDULE;
			} else {
				this.status = RaceStatus.NOT_AVAILABLE;
			}
		},
		generateRounds() {
			for (let i = 0; i < this.roundsCount; i++) {
				this.rounds.push(generateRound(i, this.horses));
			}
			this.currentRound = 1;
			this.status = RaceStatus.READY_TO_RACE;
		},
		startRace() {
			this.status = RaceStatus.RACING;
			this.rounds = this.rounds.map(round => {
				if (round.order === 1)
					round.status = RoundStatus.RACING;
				else
					round.status = RoundStatus.IN_QUEUE;
				return round;
			});

			this.startRound();
		},
		finishRace() {
			this.status = RaceStatus.FINISHED;
			this.currentRound = 1;
		},
		startRound() {
			this.rounds = this.rounds.map(round => {
				if (round.order === this.currentRound) {
					round.status = RoundStatus.RACING;
					this.handleRace(round);
				}
				return round;
			});
		},
		finishRound(round: Round) {
			round.endTime = new Date().getTime();

			setTimeout(() => {
				round.status = RoundStatus.FINISHED;
				round.horses.map(horse => {
					horse.status = HorseStatus.FINISHED;
					horse.position = 0;

					return horse;
				});
				round.result = generateResults(round);

				if (this.currentRound < this.rounds.length) {
					setTimeout(() => {
						this.currentRound++;
						if (this.isAutoPlayOn)
							this.startRound();
					}, 200);
				} else {
					this.finishRace();
				}
			}, 200);

		},
		handleRace(round: Round) {
			setTimeout(() => {
				round.startTime = new Date().getTime();
				round.horses.map(horse =>
					horse.status === HorseStatus.READY_TO_RACE || horse.status === HorseStatus.FINISHED
						? horse.status = HorseStatus.RACING
						: horse.status = HorseStatus.NOT_READY);
			}, 100);

			round.horses.forEach(horse => {
				const roundInterval = setInterval(() => {
					updateHorsePosition(horse, round.length);

					if (horse.status === HorseStatus.FINISHED) {
						if (round.horses.every(horse => horse.status === HorseStatus.FINISHED)) {
							this.finishRound(round);
						}

						clearInterval(roundInterval);
					}
				}, 100);
			});
		},
	},
});