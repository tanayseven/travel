/** "1.5 hr" or "45 min" as a number of minutes. */
export function minutesOf(length: string): number {
	const [amount, unit] = length.split(' ');
	return Number(amount) * (unit === 'hr' ? 60 : 1);
}

export const lengthOf = (minutes: number) =>
	minutes < 60 ? `${minutes} min` : `${Math.round((minutes / 60) * 100) / 100} hr`;

/** Minutes after midnight as "6:15 am". */
export function timeOf(minutes: number): string {
	const whole = Math.round(minutes);
	const hour = Math.floor(whole / 60);
	return `${((hour + 11) % 12) + 1}:${String(whole % 60).padStart(2, '0')} ${hour % 24 < 12 ? 'am' : 'pm'}`;
}

/** "6:15 am" as minutes after midnight. */
export function clockOf(time: string): number {
	const [, hour, minute, half] = time.match(/^(\d+):(\d+) (am|pm)$/)!;
	return (Number(hour) % 12) * 60 + Number(minute) + (half === 'pm' ? 720 : 0);
}
