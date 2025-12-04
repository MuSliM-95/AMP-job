import { Server } from 'http';
import express, { Express } from 'express';
import { inject, injectable } from 'inversify';
import { TYPES } from './types';
import { ILoggerService } from './common/interface/logger.Interface';
import { IDotenvService } from './common/interface/dotenv.interface';
import { IErrorMiddleware } from './common/interface/errorMiddleware.interface';
import cookieParser from 'cookie-parser';
import { IPostgreSQL } from './config/interfaces/postgresql.interface';
import { BookingController } from './bookings/booking.controller';
import { EventController } from './events/events.controller';

@injectable()
export class App {
	private _port: number;
	private _server: Server;
	private _app: Express;

	constructor(
		@inject(TYPES.LoggerService) private readonly loggerService: ILoggerService,
		@inject(TYPES.DotenvService) private readonly dotenvService: IDotenvService,
		@inject(TYPES.ErrorMiddleware) private readonly errorMiddleware: IErrorMiddleware,
		@inject(TYPES.PostgreSQL) private readonly postgreSQL: IPostgreSQL,
		@inject(TYPES.BookingController) private readonly bookingController: BookingController,
		@inject(TYPES.EventController) private readonly eventController: EventController,
	) {
		this._app = express();
		this._port = 3000;
	}

	public useMiddleware() {
		this._app.use(express.json());
		this._app.use(cookieParser());
	}

	public useErrorMiddleware() {
		this._app.use(this.errorMiddleware.catch.bind(this.errorMiddleware));
	}

	public useRoutes() {
		this._app.use('/api', this.bookingController.router);
		this._app.use('/api', this.eventController.router);
	}

	public async init() {
		await this.postgreSQL.connect();
		this.useMiddleware();
		this.useRoutes();
		this.useErrorMiddleware()
		const host = this.dotenvService.get('API_HOST') || 'localhost';
		this._server = this._app.listen(this._port, host);
		this.loggerService.log(`Сервер запушен на http://${host}:${this._port}`);
	}
}
