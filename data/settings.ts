import type { ClaimSettings, Settings, SellSettings } from '@/types/settings';

export const SETTINGS: Settings = {
	retryAttempts: 5,
	retryDelay: 1000,
	needClaim: true,
	needSwap: true,
};

export const CLAIM_SETTINGS: ClaimSettings = {
	configId: 'e38b2ed6596511f0974e06e301540dd7',
	startDate: 1751706000000,
};

export const SELL_SETTINGS: SellSettings = {
	slippage: '0.15',
	chainId: '56',
	fromToken: {
		symbol: 'AIN',
		amount: '600',
		contractAddress: '0x9558a9254890b2a8b057a789f413631b9084f4a3',
	},
	toToken: {
		symbol: 'USDT',
		contractAddress: '',
	},
};
