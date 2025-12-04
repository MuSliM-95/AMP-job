import { Model } from "../common/base.model";

export interface IBookingModels {
	id: number
	event_id: number
	user_id: number
	created_at: Date
}

export class BookingModels extends Model {
	constructor() {
		super()
		this.table = `
		CREATE TABLE IF NOT EXISTS bookings(
          id SERIAL PRIMARY KEY,
		  event_id INT REFERENCES events(id),
		  user_id VARCHAR,
		  created_at TIMESTAMP DEFAULT NOW()
		)
		`
	}
}