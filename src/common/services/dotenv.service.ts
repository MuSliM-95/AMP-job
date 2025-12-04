import { DotenvParseOutput, config } from 'dotenv';
import { inject, injectable } from 'inversify';
import { IDotenvService } from '../interface/dotenv.interface';
import { TYPES } from '../../types';
import { ILoggerService } from '../interface/logger.Interface';

@injectable()
export class DotenvService implements IDotenvService {
	private _config: DotenvParseOutput = {};

	constructor(@inject(TYPES.LoggerService) private readonly loggerService: ILoggerService) {
		const result = config();

		if (result.error) {
			this.loggerService.error('[DotenvConfig] Не удалось прочитать файл .env или он отсутствует.')
		} else {
			this.loggerService.log('[DotenvConfig] Конфигурация .env загружена.')
			this._config = result.parsed!;
		}
	}

	public get(key: string): string {
		return this._config[key] || process.env[key] || '';
	}
}
