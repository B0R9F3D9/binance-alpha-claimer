import { HEADERS } from 'data/account';
import { CLAIM_SETTINGS, SETTINGS } from 'data/settings';

import { Client } from '@/core/client';
import { logger } from '@/lib/logger';
import { retry, sleep } from '@/lib/utils';

async function main() {
	logger.info('Starting...');
	const client = new Client(HEADERS);

	if (SETTINGS.needClaim) {
		const start = CLAIM_SETTINGS.startDate - Date.now();
		if (start > 0) {
			logger.info(`Waiting for claim start date: ${start / 1000} seconds`);
			await sleep(start);
		}

		await retry(() => client.claim(), 'Claim');
	}

	if (SETTINGS.needSwap) {
		const quote = await retry(() => client.getQuote(), 'Get quote');
		await retry(() => client.sell(quote), 'Sell');
	}
}

main().catch(error => {
	logger.error(`Application error: ${error}`);
	process.exit(1);
});
