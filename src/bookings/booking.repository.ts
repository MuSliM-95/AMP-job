import { inject, injectable } from 'inversify';
import { IBookingRepository } from './interface/booking.repository.interface';
import { TYPES } from '../types';
import { IPostgreSQL } from '../config/interfaces/postgresql.interface';
import { ILoggerService } from '../common/interface/logger.Interface';
import { IBookingModels } from './booking,model';
import { QueryResult } from 'pg';

@injectable()
export class BookingRepository implements IBookingRepository {
	constructor(
		@inject(TYPES.PostgreSQL) private readonly postgres: IPostgreSQL,
		@inject(TYPES.LoggerService) private readonly logger: ILoggerService,
	) {}

	public async getBooking(event_id: number, user_id: string): Promise<IBookingModels | null> {
		const result = await this.postgres.pool.query<IBookingModels>(
			`SELECT * FROM bookings WHERE user_id = $1 AND event_id = $2`,
			[user_id, event_id],
		);

		return result.rows[0] ?? null;
	}

	public async create(event_id: number, user_id: string): Promise<QueryResult> {
		return this.postgres.pool.query(`INSERT INTO bookings (event_id, user_id) VALUES ($1, $2)`, [
			event_id,
			user_id,
		]);
	}
}
