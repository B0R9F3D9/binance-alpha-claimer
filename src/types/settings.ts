export interface Settings {
	retryAttempts: number;
	retryDelay: number;
	needClaim: boolean;
	needSwap: boolean;
	startDate: number;
	haveConfig: boolean;
	slippage: number;
}

export interface Config {
	tokenSymbol: string;
	airdropAmount: number;
	contractAddress: string;
	binanceChainId: string;
	configId: string;
}
