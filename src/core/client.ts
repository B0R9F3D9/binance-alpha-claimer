import axios, { type AxiosInstance } from 'axios';
import { HEADERS, PROXY } from 'data/account';
import { SETTINGS } from 'data/settings';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { SocksProxyAgent } from 'socks-proxy-agent';

import { logger } from '@/lib/logger';
import type {
	ClaimResponse,
	ConfigResponse,
	QuoteResponse,
	SwapResponse,
} from '@/types/api';

export class Client {
	private axiosInstance: AxiosInstance;

	public constructor() {
		const agent = PROXY
			? PROXY.startsWith('socks')
				? new SocksProxyAgent(PROXY)
				: new HttpsProxyAgent(PROXY)
			: null;

		this.axiosInstance = axios.create({
			baseURL: 'https://www.binance.com/bapi/defi/',
			timeout: 1000,
			headers: HEADERS,
			httpAgent: agent,
			httpsAgent: agent,
		});
	}

	async getConfig() {
		const resp = await this.axiosInstance.post<ConfigResponse>(
			'/v1/friendly/wallet-direct/buw/growth/query-alpha-airdrop',
			{
				page: 1,
				rows: 6,
			},
		);

		logger.debug('Get config request:', JSON.stringify(resp.config));
		logger.debug('Get config response:', JSON.stringify(resp.data));

		if (
			resp.status !== 200 ||
			resp.data.code !== '000000' ||
			!resp.data.data ||
			!resp.data.success
		)
			throw new Error(resp.data.message + ' ' + resp.data.messageDetail);

		return resp.data.data.configs[0];
	}

	async claim(configId: string) {
		const resp = await this.axiosInstance.post<ClaimResponse>(
			'/v2/private/wallet-direct/buw/growth/claim-alpha-airdrop',
			{
				configId,
			},
		);

		logger.debug('Claim request:', JSON.stringify(resp.config));
		logger.debug('Claim response:', JSON.stringify(resp.data));

		if (
			resp.status !== 200 ||
			resp.data.code !== '000000' ||
			!resp.data.data ||
			!resp.data.success
		)
			throw new Error(resp.data.message + ' ' + resp.data.messageDetail);

		return resp.data.data;
	}

	async getQuote(
		config: NonNullable<ConfigResponse['data']>['configs'][number],
	) {
		const resp = await this.axiosInstance.post<QuoteResponse>(
			'/v1/private/wallet-direct/swap/cex/get-quote',
			{
				fromToken: config.tokenSymbol,
				fromContractAddress: config.contractAddress,
				fromBinanceChainId: config.binanceChainId,
				fromCoinAmount: config.airdropAmount.toString(),
				toToken: 'USDT',
				toContractAddress: '',
				toBinanceChainId: config.binanceChainId,
				priorityMode: 'priorityOnCustom',
				customNetworkFeeMode: 'priorityOnSuccess',
				customSlippage: `0.${SETTINGS.slippage}`,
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
		)
			throw new Error(resp.data.message + ' ' + resp.data.messageDetail);

		return resp.data.data;
	}

	async sell(
		config: NonNullable<ConfigResponse['data']>['configs'][number],
		quote: NonNullable<QuoteResponse['data']>,
	) {
		const resp = await this.axiosInstance.post<SwapResponse>(
			'/v2/private/wallet-direct/swap/cex/sell/pre/payment',
			{
				extra: quote.extra,
				fromBinanceChainId: config.binanceChainId,
				fromCoinAmount: config.airdropAmount.toString(),
				fromContractAddress: config.contractAddress,
				fromToken: config.tokenSymbol,
				priorityMode: 'priorityOnCustom',
				toBinanceChainId: config.binanceChainId,
				toCoinAmount: quote.toCoinAmount,
				toToken: 'USDT',
			},
		);

		logger.debug('Sell request:', JSON.stringify(resp.config));
		logger.debug('Sell response:', JSON.stringify(resp.data));

		if (
			resp.status !== 200 ||
			resp.data.code !== '000000' ||
			!resp.data.data ||
			!resp.data.success
		)
			throw new Error(resp.data.message + ' ' + resp.data.messageDetail);

		return resp.data.data;
	}
}
