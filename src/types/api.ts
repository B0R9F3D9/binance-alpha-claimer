interface BinanceResponse<T> {
	code: string;
	message: string | null;
	messageDetail: string | null;
	data: T | null;
	success: boolean;
}

export type ConfigResponse = BinanceResponse<{
	configs: {
		configId: string;
		configName: string;
		configDescription: string;
		configSequence: number;
		pointsThreshold: number;
		deductPoints: number;
		binanceChainId: string;
		chainIconUrl: string;
		contractAddress: string;
		tokenSymbol: string;
		tokenLogo: string;
		alphaId: string;
		airdropAmount: number;
		displayStartTime: number;
		claimStartTime: number;
		claimEndTime: number;
		twoStageFlag: boolean;
		stageMinutes: number;
		secondPointsThreshold: number;
		claimedRatio: string;
		status: string;
		claimInfo: {
			canClaim: boolean;
			claimLocation: string;
			address: string;
			isEligible: boolean;
			isSecondEligible: boolean;
			isClaimed: boolean;
			claimStatus: string;
			isClaimedInFirstStage: boolean;
			isClaimedInSecondStage: boolean;
		};
		claimPreCheckInfo: {
			beforeDisplayMinutes: number;
			isDisplayPreCheck: boolean;
			isUserPreCheckPass: boolean;
		};
	}[];
	pageInfo: {
		curPage: number;
		total: number;
	};
	userInfo: {
		isRiskHit: boolean;
		isCompliancePass: boolean;
		hasWeb3Wallet: object;
	};
}>;

export type ClaimResponse = BinanceResponse<{
	configId: string;
	claimStatus: object;
	claimLocation: object;
}>;

export type QuoteResponse = BinanceResponse<{
	minInputAmount: string;
	maxInputAmount: string;
	minReceivedAmount: string;
	isMinReceiveTooLow: boolean;
	toCoinAmount: string;
	mevProtection: boolean;
	rate: {
		fromToRatio: string;
		basicFromToRatio: string;
		networkFee: string;
		tradingFee: string;
	};
	mode: {
		priorityOnPrice: {
			slippage: string;
			networkFee: string;
			customNetworkFeeMode: object;
		};
		priorityOnSuccess: {
			slippage: string;
			networkFee: string;
			customNetworkFeeMode: object;
		};
		priorityOnCustom: {
			slippage: string;
			networkFee: string;
			customNetworkFeeMode: 'priorityOnSuccess' | 'priorityOnPrice';
		};
	};
	extra: string;
	priorityMode: 'priorityOnCustom' | 'priorityOnPrice' | 'priorityOnSuccess';
	mevDisableWarning: boolean;
	fromCoinAmountInUsd: string;
	toCoinAmountInUsd: string;
	minReceivedAmountInUsd: string;
}>;

export type SwapResponse = BinanceResponse<{
	orderId: string;
	direction: 'sell';
	fromToken: string;
	fromTokenAmount: string;
	fromBinanceChainId: string;
	fromTokenId: string;
	fromContractAddress: string;
	toToken: string;
	toTokenAmount: string;
	toBinanceChainId: string;
	toTokenId: string;
	toContractAddress: string;
	status: 'processing' | string;
	dbCreateTime: number;
	dbUpdateTime: number;
	feeDetail: {
		id: number;
		direction: 'TO';
		ratePercent: number;
		defaultRatePercent: number;
		rateCoinAmount: number;
		rateFiatValue: number;
		coinPriceInUSD: number | null;
		decimals: number | null;
	};
	intermediateTokens: null;
	source: 'BINANCE_ALPHA_PAY';
	fromBridgeFee: number;
	nativeTokenPrice: number;
	vendorFromCoinAmount: string;
	chainGasFeeInUsd: number;
	chainGasTokenAmount: null;
	chainToAmount: string;
	uniQuoteId: string;
	quotePrice: null;
	chainAmount: null;
	slippage: number;
}>;
