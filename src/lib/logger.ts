import * as fs from 'fs';
import type { TransformableInfo } from 'logform';
import * as path from 'path';
import * as winston from 'winston';

const customFormat = winston.format.printf(
	(info: TransformableInfo): string => {
		const { level, message, timestamp, [Symbol.for('splat')]: splat } = info;
		const args = splat
			? (splat as unknown[]).map((arg: any) => String(arg))
			: [];
		const fullMessage = [message, ...args].join(' ');
		return `${timestamp} | ${level} | ${fullMessage}`;
	},
);

const logDir = './logs';
if (!fs.existsSync(logDir)) {
	fs.mkdirSync(logDir, { recursive: true });
}

export const logger = winston.createLogger({
	transports: [
		new winston.transports.File({
			level: 'debug',
			filename: path.join(
				logDir,
				`${new Date().toISOString().split('T')[0]}.log`,
			),
			format: winston.format.combine(
				winston.format.errors({ stack: true }),
				winston.format.splat(),
				winston.format.timestamp({ format: 'HH:mm:ss:SS' }),
				customFormat,
			),
		}),
		new winston.transports.Console({
			level: 'info',
			format: winston.format.combine(
				winston.format.colorize(),
				winston.format.splat(),
				winston.format.timestamp({ format: 'HH:mm:ss:SS' }),
				customFormat,
			),
		}),
	],
});
