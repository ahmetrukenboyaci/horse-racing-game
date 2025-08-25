import type { Horse } from './horse.ts';
import type { Result } from './result.ts';

enum RoundStatus {
	READY_TO_RACE,
	IN_QUEUE,
	RACING,
	FINISHED,
}

interface Round {
	order: number;
	depreciationFactor: number;
	horses: Horse[];
	length: 1200 | 1400 | 1600 | 1800 | 2000 | 2200;
	status: RoundStatus;
	startTime?: number;
	endTime?: number;
	result: Result[];
}

export { RoundStatus };
export type { Round };