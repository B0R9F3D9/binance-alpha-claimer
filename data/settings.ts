import type { Config, Settings } from '@/types/settings';

export const CONFIG: Config = {
	tokenSymbol: '',
	airdropAmount: 0,
	contractAddress: '',
	binanceChainId: '',
	configId: '',
};

export const SETTINGS: Settings = {
	retryAttempts: 5,
	retryDelay: 1000,
	needClaim: true,
	needSwap: true,
	startDate: new Date('2025-07-11 00:00:00').getTime(),
	haveConfig: true,
	slippage: 15,
};
