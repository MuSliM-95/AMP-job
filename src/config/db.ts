import { inject, injectable, multiInject } from 'inversify';
import { Pool } from 'pg';
import { TYPES } from '../types';
import { IDotenvService } from '../common/interface/dotenv.interface';
import { ILoggerService } from '../common/interface/logger.Interface';
import { IPostgreSQL } from './interfaces/postgresql.interface';
import { Model } from '../common/base.model';

@injectable()
export class PostgreSQL implements IPostgreSQL {
	pool: Pool;

	constructor(
		@inject(TYPES.DotenvService) private readonly dotenvService: IDotenvService,
		@inject(TYPES.LoggerService) private readonly loggerService: ILoggerService,
		@multiInject(TYPES.Models) private readonly models: Model[],
	) {
		this.pool = new Pool({
			user: this.dotenvService.get('POSTGRES_USER'),
			password: this.dotenvService.get('POSTGRES_PASSWORD'),
			host: this.dotenvService.get('POSTGRES_HOSTNAME'),
			port: Number(this.dotenvService.get('POSTGRES_PORT')),
			database: this.dotenvService.get('POSTGRES_DB'),
		});
	}

	public async connect() {
		try {
			await this.pool.connect();

			for (const model of this.models) {
				await this.pool.query(model.createTable());
			}

			this.loggerService.log('[PostgreSQL] Успешно подключились к безе данных');
		} catch (error) {
			if (error instanceof Error) {
				this.loggerService.error(
					'[PostgreSQL] Ошибка при подключение к базе данных ' + error.message,
				);
			}
		}
	}
}
