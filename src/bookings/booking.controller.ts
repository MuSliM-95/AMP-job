import { inject, injectable } from 'inversify';
import { BaseController } from '../common/base.controller';
import { TYPES } from '../types';
import { ILoggerService } from '../common/interface/logger.Interface';
import { NextFunction, Request, Response } from 'express';
import { IBookingController } from './interface/booking.controller.interface';
import { IBookingService } from './interface/booking.service.interface';
import { ValidatorMiddleware } from '../common/validate.middleware';
import { ReserveDto } from './dto/reserve.dto';

@injectable()
export class BookingController extends BaseController implements IBookingController {
	constructor(
		@inject(TYPES.LoggerService) private readonly logger: ILoggerService,
		@inject(TYPES.BookingService) private readonly bookingService: IBookingService,
	) {
		super(logger);
		this.bindRoutes([
			{
				method: 'post',
				path: '/bookings/reserve',
				middlewares: [new ValidatorMiddleware(ReserveDto)],
				func: this.reserve,
			},
		]);
	}

	public async reserve({ body }: Request, res: Response, next: NextFunction) {
		const { event_id, user_id } = body;
		const data = await this.bookingService.reserve(event_id, user_id);

		res.status(200).json(data)
	}
}
