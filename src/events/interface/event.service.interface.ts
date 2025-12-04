import { QueryResult } from 'pg';
import { EventModel } from '../event.model';

export interface IEventService {
	eventCreate(name: string, total_seats: string): Promise<QueryResult>
	getEventByID(event_id: number): Promise<EventModel>;
	eventUpdate(event_id: number): Promise<QueryResult>;
}
