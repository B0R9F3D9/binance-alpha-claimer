import { SETTINGS } from 'data/settings';

import { logger } from '@/lib/logger';

export function randomInt(min: number, max: number) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomFloat(min: number, max: number) {
	return Math.random() * (max - min) + min;
}

export function sleep(ms: number) {
	if (ms <= 0) return;
	return new Promise(resolve => setTimeout(resolve, ms));
}

export async function retry<T>(
	task: () => Promise<T>,
	name: string,
	attempts = SETTINGS.retryAttempts,
	delay = SETTINGS.retryDelay,
): Promise<T> {
	try {
		return await task();
	} catch (error) {
		const remaining = SETTINGS.retryAttempts - attempts + 1;
		logger.error(
			`${name} error (${remaining}/${SETTINGS.retryAttempts}): ${error}`,
		);
		if (attempts <= 1) throw error;
		await sleep(delay);
		return retry(task, name, attempts - 1, delay);
	}
}
