import type { Horse } from '../types/horse.ts';
import { HorseStatus } from '../types/horse.ts';
import { HORSE_NAMES } from '../constants/Horses.ts';
import type { Round } from '../types/round.ts';
import { RoundStatus } from '../types/round.ts';
import { ROUND_LENGTHS } from '../constants/Rounds.ts';
import type { Result } from '../types/result.ts';

export function calculateAnimationSpeed(horse: Horse): string {
	const speed = calculateSpeed(horse);

	const animationSpeed = 1.31 - ((1.1 / 100) * speed * 0.87);

	return animationSpeed + 's';
}

export function getRandomNumber(max: number, min: number): number {
	return Number((Math.random() * (max - min) + min).toFixed(2));
}

export function getRandomColor(): string {
	return '#' + (Math.random() * 0xFFFFFF << 0).toString(16).padStart(6, '0');
}

export function calculateSpeed(horse: Pick<Horse, 'condition' | 'motivationFactor' | 'power'>): number {
	const { condition, motivationFactor, power } = horse;

	return condition * motivationFactor * power * 10;
}

export function generateHorse(i: number): Horse {
	const condition = getRandomNumber(1, 0);
	return {
		name: HORSE_NAMES[i - 1],
		motivationFactor: 1,
		color: getRandomColor(),
		status: condition > 0.2 ? HorseStatus.READY_TO_RACE : HorseStatus.NOT_READY,
		condition,
		power: getRandomNumber(1, 0.6),
		position: 0,
	};
}

export function selectHorses(horses: Horse[], count: number): Horse[] {
	horses = horses.filter(horse => horse.status === HorseStatus.READY_TO_RACE);
	const shuffledHorses = [...horses].sort(() => Math.random() - 0.5);

	return shuffledHorses.slice(0, count);
}

export function generateRound(i: number, horses: Horse[]): Round {
	return {
		order: i + 1,
		depreciationFactor: getRandomNumber(.083, .001),
		horses: selectHorses(horses, 10),
		length: ROUND_LENGTHS[i],
		status: RoundStatus.READY_TO_RACE,
		result: [],
	};
}

export function updateHorsePosition(horse: Horse, length: number) {
	const speed = calculateSpeed(horse);
	if (length - horse.position >= speed)
		horse.position += speed;
	else if (length - horse.position > 0)
		horse.position += length - horse.position;
	else {
		horse.position = length;
		horse.endTime = new Date().getTime() - 100;
		horse.status = HorseStatus.FINISHED;
	}
}

export function generateResults(round: Round): Result[] {
	const results: Result[] = round.horses.map((horse) => ({
		roundId: round.order,
		horseName: horse.name,
		horseColor: horse.color,
		finishTime: horse?.endTime ?? 0,
		startTime: round?.startTime ?? 0,
		distance: round.length,
	}));

	return results.sort((a, b) => a.finishTime - b.finishTime);
}

export function isHorseCountEnough(horses: Horse[]): boolean {
	const availableHorses = horses.filter(horse => horse.condition > 0.2);
	return availableHorses.length >= 10;
}