enum HorseStatus {
	NOT_READY,
	READY_TO_RACE,
	RACING,
	FINISHED,
}

interface Horse {
	name: string;
	color: string;
	condition: number;
	status: HorseStatus;
	motivationFactor: number;
	power: number;
	position: number;
	endTime?: number;
}

export { HorseStatus };
export type { Horse };