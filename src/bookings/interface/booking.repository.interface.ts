import { QueryResult } from "pg";
import { IBookingModels } from "../booking,model";

export interface IBookingRepository {
	create(event_id: number, user_id: string): Promise<QueryResult>;
	getBooking(event_id: number, user_id: string): Promise<IBookingModels | null>
}
