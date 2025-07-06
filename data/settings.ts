import type { Settings } from '@/types/settings';

export const SETTINGS: Settings = {
	retryAttempts: 5,
	retryDelay: 1000,
	needClaim: true,
	needSwap: true,
	startDate: new Date('2024-12-12 15:00:00').getTime(),
	slippage: 15,
};
