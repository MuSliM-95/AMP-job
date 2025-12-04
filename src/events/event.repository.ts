import { inject, injectable } from 'inversify';
import { IEventRepository } from './interface/event.repository.interface';
import { TYPES } from '../types';
import { IPostgreSQL } from '../config/interfaces/postgresql.interface';
import { EventModel } from './event.model';
import { QueryResult } from 'pg';

@injectable()
export class EventRepository implements IEventRepository {
	constructor(@inject(TYPES.PostgreSQL) private readonly postgres: IPostgreSQL) {}

	public async create(name: string, total_seats: string): Promise<QueryResult> {
		const result = await this.postgres.pool.query(
			`INSERT INTO events (name, total_seats) VALUES ($1, $2) RETURNING *`,
			[name, total_seats],
		);

		return result.rows[0];
	}

	public async getEventByID(event_id: number): Promise<EventModel | null> {
		const result = await this.postgres.pool.query<EventModel>(
			`SELECT * from events WHERE id = $1`,
			[event_id],
		);

		return result.rows[0] ?? null;
	}

	public async update(event_id: number): Promise<QueryResult> {
		return this.postgres.pool.query(
			`UPDATE events SET total_seats = total_seats - 1 WHERE id = $1`,
			[event_id],
		);
	}
}
