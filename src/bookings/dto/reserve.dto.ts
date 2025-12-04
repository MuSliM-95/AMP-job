import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class ReserveDto {
	@IsNumber()
	@IsNotEmpty()
	event_id: number;

	@IsString()
	@IsNotEmpty()
	user_id: string;
}
