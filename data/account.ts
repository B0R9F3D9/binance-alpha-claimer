import type { AccountHeaders } from '@/types/account';

export const PROXY: string | null = 'protocol://username:password@host:port';

export const HEADERS: AccountHeaders = {
	accept: '*/*',
	'accept-language': '',
	'bnc-uuid': '',
	clienttype: 'web',
	'content-type': 'application/json',
	csrftoken: '',
	'device-info': '',
	'fvideo-id': '',
	lang: '',
	priority: 'u=0, i',
	'sec-ch-ua': '',
	'sec-ch-ua-mobile': '',
	'sec-ch-ua-platform': '',
	'sec-fetch-dest': '',
	'sec-fetch-mode': '',
	'sec-fetch-site': '',
	'user-agent': '',
	cookie: '',
};
