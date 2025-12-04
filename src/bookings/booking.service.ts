import { inject, injectable } from 'inversify';
import { IBookingService } from './interface/booking.service.interface';
import { TYPES } from '../types';
import { IEventService } from '../events/interface/event.service.interface';
import { IBookingRepository } from './interface/booking.repository.interface';
import { HTTPError } from '../common/http.error.class';

@injectable()
export class BookingService implements IBookingService {
	constructor(
		@inject(TYPES.EventService) private readonly eventService: IEventService,
		@inject(TYPES.BookingRepository) private readonly bookingRepository: IBookingRepository,
	) {}
	public async reserve(event_id: number, user_id: string): Promise<{ message: string }> {
		const event = await this.eventService.getEventByID(event_id);

		const booking = await this.bookingRepository.getBooking(event_id, user_id);

		if (booking) {
			throw new HTTPError(409, 'Вы уже забронировали место в этом мероприятие.', 'BookingService');
		}

		if (!event.total_seats) {
			throw new HTTPError(422, 'Мест на мероприятие нет', 'BookingService');
		}

		await this.bookingRepository.create(event_id, user_id);

		await this.eventService.eventUpdate(event_id);

		return {
			message: 'Вы забронировали место на мероприятие.',
		};
	}
}
