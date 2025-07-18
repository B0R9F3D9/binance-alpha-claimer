import { CONFIG, SETTINGS } from 'data/settings';

import { Client } from '@/core/client';
import { logger } from '@/lib/logger';
import { retry, sleep } from '@/lib/utils';

async function main() {
	const client = new Client();

	if (Date.now() < SETTINGS.startDate)
		logger.info(
			`Starting in ${(SETTINGS.startDate - Date.now()) / 1000} seconds...`,
		);
	else logger.info('Starting...');

	while (true) {
		const remaining = SETTINGS.startDate - Date.now();
		if (remaining <= 1) break;
		process.stdout.write(
			`\rWaiting for start: ${remaining / 1000} seconds... `,
		);
		await new Promise(resolve => setImmediate(resolve));
	}
	process.stdout.write('\r\x1B[2K');

	let config;
	if (SETTINGS.haveConfig) {
		config = CONFIG;
		logger.debug(`Using existing config: ${JSON.stringify(config)}`);
	} else {
		logger.info('Getting config...');
		config = await retry(() => client.getConfig(), 'Get config');
		logger.info(`Successfully got config for $${config.tokenSymbol}`);
	}

	if (SETTINGS.needClaim) {
		logger.info(`Claiming ${config.airdropAmount} $${config.tokenSymbol}...`);
		await retry(() => client.claim(config.configId), 'Claim');
		logger.info('Successfully claimed');
	}

	if (SETTINGS.needSwap) {
		await retry(async () => {
			logger.info('Getting quote...');
			const quote = await client.getQuote(config);
			logger.info('Successfully got quote');

			logger.info(`Selling for ${quote.toCoinAmount} $USDT...`);
			logger.debug(`Slippage: ${SETTINGS.slippage}%`);
			logger.debug(`Min receive: ${quote.minReceivedAmount} $USDT`);
			await client.sell(config, quote);
			logger.info('Successfully sold');
		}, 'Get quote and sell');
	}
}

main().catch(error => {
	logger.error(`Application error: ${error}`);
	process.exit(1);
});
