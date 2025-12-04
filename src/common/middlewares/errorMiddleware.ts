import { Request, Response, NextFunction } from 'express';
import { IErrorMiddleware } from '../interface/errorMiddleware.interface';
import { HTTPError } from '../http.error.class';
import { inject, injectable } from 'inversify';
import { TYPES } from '../../types';
import { ILoggerService } from '../interface/logger.Interface';

@injectable()
export class ErrorMiddleware implements IErrorMiddleware {
	constructor(@inject(TYPES.LoggerService) private readonly loggerService: ILoggerService) {}
	catch(
		err: Error,
		req: Request,
		res: Response<any, Record<string, any>>,
		next: NextFunction,
	): void {
		if (err instanceof HTTPError) {
			this.loggerService.error(`[${err.context}] Ошибка: ${err.statusCode} ${err.message}`);
			res.status(err.statusCode).json({ err: err.message });
		} else {
			this.loggerService.error(`${err.message}`);
			res.status(500).json({ err: err.message });
		}
	}
}
