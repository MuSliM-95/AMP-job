import { inject, injectable } from 'inversify';
import { IEventService } from './interface/event.service.interface';
import { TYPES } from '../types';
import { IEventRepository } from './interface/event.repository.interface';
import { HTTPError } from '../common/http.error.class';
import { EventModel } from './event.model';
import { QueryResult } from 'pg';

@injectable()
export class EventService implements IEventService {
	constructor(@inject(TYPES.EventRepository) private readonly eventRepository: IEventRepository) {}

	public async eventCreate(name: string, total_seats: string): Promise<QueryResult<any>> {
		return this.eventRepository.create(name, total_seats);
	}

	public async getEventByID(event_id: number): Promise<EventModel> {
		const event = await this.eventRepository.getEventByID(event_id);

		if (!event) {
			throw new HTTPError(404, 'Мероприятие не найдено.', 'getEventByID');
		}

		return event;
	}

	public async eventUpdate(event_id: number): Promise<QueryResult> {
		return this.eventRepository.update(event_id);
	}
}
