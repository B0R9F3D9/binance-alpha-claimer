import axios, { type AxiosInstance } from 'axios';
import { CLAIM_SETTINGS, SELL_SETTINGS } from 'data/settings';

import { logger } from '@/lib/logger';
import type { AccountHeaders } from '@/types/account';
import type { ClaimResponse, QuoteResponse, SwapResponse } from '@/types/api';

export class Client {
	private axiosInstance: AxiosInstance;

	public constructor(headers: AccountHeaders) {
		this.axiosInstance = axios.create({
			baseURL: 'https://www.binance.com/bapi/defi/v1/private/wallet-direct',
			timeout: 5000,
			headers,
		});
	}

	async claim() {
		const resp = await this.axiosInstance.post<ClaimResponse>(
			'/buw/growth/claim-alpha-airdrop',
			{
				configId: CLAIM_SETTINGS.configId,
			},
		);

		logger.debug('Claim request:', JSON.stringify(resp.config));
		logger.debug('Claim response:', JSON.stringify(resp.data));

		if (
			resp.status !== 200 ||
			resp.data.code !== '000000' ||
			!resp.data.data ||
			!resp.data.success
		) {
			throw new Error(resp.data.message + ' ' + resp.data.messageDetail);
		}

		return resp.data.data;
	}

	async getQuote() {
		const resp = await this.axiosInstance.post<QuoteResponse>(
			'/swap/cex/get-quote',
			{
				fromToken: SELL_SETTINGS.fromToken.symbol,
				fromContractAddress: SELL_SETTINGS.fromToken.contractAddress,
				fromBinanceChainId: SELL_SETTINGS.chainId,
				fromCoinAmount: SELL_SETTINGS.fromToken.amount,
				toToken: SELL_SETTINGS.toToken.symbol,
				toContractAddress: SELL_SETTINGS.toToken.contractAddress,
				toBinanceChainId: SELL_SETTINGS.chainId,
				priorityMode: 'priorityOnCustom',
				customNetworkFeeMode: 'priorityOnSuccess',
				customSlippage: SELL_SETTINGS.slippage,
			},
		);

		logger.debug('Get quote request:', JSON.stringify(resp.config));
		logger.debug('Get quote response:', JSON.stringify(resp.data));

		if (
			resp.status !== 200 ||
			resp.data.code !== '000000' ||
			!resp.data.data ||
			!resp.data.success ||
			resp.data.data.isMinReceiveTooLow
		) {
			throw new Error(resp.data.message + ' ' + resp.data.messageDetail);
		}

		return resp.data.data;
	}

	async sell(quote: QuoteResponse['data']) {
		const resp = await this.axiosInstance.post<SwapResponse>(
			'/swap/cex/sell/pre/payment',
			{
				extra: quote!.extra,
				fromBinanceChainId: SELL_SETTINGS.chainId,
				fromCoinAmount: SELL_SETTINGS.fromToken.amount,
				fromContractAddress: SELL_SETTINGS.fromToken.contractAddress,
				fromToken: SELL_SETTINGS.fromToken.symbol,
				priorityMode: 'priorityOnCustom',
				toBinanceChainId: SELL_SETTINGS.chainId,
				toCoinAmount: quote!.toCoinAmount,
				toToken: SELL_SETTINGS.toToken.symbol,
			},
		);

		logger.debug('Sell request:', JSON.stringify(resp.config));
		logger.debug('Sell response:', JSON.stringify(resp.data));

		if (
			resp.status !== 200 ||
			resp.data.code !== '000000' ||
			!resp.data.data ||
			!resp.data.success
		) {
			throw new Error(resp.data.message + ' ' + resp.data.messageDetail);
		}

		return resp.data.data;
	}
}
