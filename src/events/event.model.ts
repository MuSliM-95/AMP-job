import { Model } from '../common/base.model';

export interface EventModel {
   id: number;
   name: string;
   total_seats: number
}

export class EventModel extends Model {
	constructor() {
		super();
		this.table = `
		CREATE TABLE IF NOT EXISTS events(
		  id SERIAL PRIMARY KEY,
		  name VARCHAR(255) NOT NULL,
		  total_seats INT NOT NULL
		) 
  `;
	}
}
