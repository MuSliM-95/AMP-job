import { inject } from 'inversify';
import { BaseController } from '../common/base.controller';
import { IEventController } from './interface/event.controller.interface';
import { TYPES } from '../types';
import { ILoggerService } from '../common/interface/logger.Interface';
import { IEventService } from './interface/event.service.interface';
import { Request, Response, NextFunction } from 'express';
import { ValidatorMiddleware } from '../common/validate.middleware';
import { EventDto } from './dto/event.dto';

export class EventController extends BaseController implements IEventController {
	constructor(
		@inject(TYPES.LoggerService) private readonly logger: ILoggerService,
		@inject(TYPES.EventService) private readonly eventsService: IEventService,
	) {
		super(logger);
		this.bindRoutes([
			{
				path: '/events/create',
				method: 'post',
				middlewares: [new ValidatorMiddleware(EventDto)],
				func: this.eventCreate,
			},
		]);
	}

	public async eventCreate({ body }: Request, res: Response, next: NextFunction): Promise<void> {
		const { name, total_seats } = body;
		const data = await this.eventsService.eventCreate(name, total_seats);
		res.status(200).json(data);
	}
}
