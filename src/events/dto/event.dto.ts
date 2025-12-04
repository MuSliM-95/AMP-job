import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class EventDto {
	@IsString()
	@IsNotEmpty()
	name: string;
	
	@IsNumber()
	@IsNotEmpty()
	total_seats: number;
}
