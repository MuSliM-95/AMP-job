export interface IBookingService {
	reserve(event_id: number, user_id: string): Promise<{ message: string }>;
}
