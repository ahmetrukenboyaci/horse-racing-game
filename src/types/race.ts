import type { Horse } from '../types/horse.ts';
import type { Round } from '../types/round.ts';

enum RaceStatus {
	NOT_READY,
	NOT_AVAILABLE,
	READY_TO_SCHEDULE,
	READY_TO_RACE,
	RACING,
	FINISHED,
}

interface RaceState {
	horses: Horse[];
	rounds: Round[];
	roundsCount: number;
	currentRound: number;
	isAutoPlayOn: boolean;
	status: RaceStatus;
}

export { RaceStatus };
export type { RaceState };