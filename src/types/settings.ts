export interface Settings {
	retryAttempts: number;
	retryDelay: number;
	needClaim: boolean;
	needSwap: boolean;
}

export interface ClaimSettings {
	configId: string;
	startDate: number;
}

export interface SellSettings {
	slippage: string;
	chainId: string;
	fromToken: {
		symbol: string;
		amount: string;
		contractAddress: string;
	};
	toToken: {
		symbol: string;
		contractAddress: string;
	};
}
