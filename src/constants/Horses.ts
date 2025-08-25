import { HorseStatus } from '../types/horse.ts';

export const HORSE_NAMES = [
	'Thunder Bolt',
	'Silver Arrow',
	'Golden Star',
	'Midnight Run',
	'Sunset Glory',
	'Ocean Wave',
	'Mountain Peak',
	'Desert Wind',
	'Forest Shadow',
	'River Flow',
	'Sky High',
	'Earth Bound',
	'Fire Storm',
	'Ice Crystal',
	'Lightning Flash',
	'Storm Cloud',
	'Rainbow Dash',
	'Moon Beam',
	'Star Light',
	'Dawn Breaker',
];

export const HORSE_STATUS = {
	[HorseStatus.NOT_READY]: 'NOT READY',
	[HorseStatus.RACING]: 'RACING',
	[HorseStatus.READY_TO_RACE]: 'READY TO RACE',
	[HorseStatus.FINISHED]: 'FINISHED',
};