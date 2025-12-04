import { QueryResult } from 'pg';
import { EventModel } from '../event.model';

export interface IEventRepository {
	create(name: string, total_seats: string): Promise<QueryResult>;
	getEventByID(event_id: number): Promise<EventModel | null>;
	update(event_id: number): Promise<QueryResult>;
}
