import { Router } from 'express';
import { IRoute } from './interface/controller.interface';
import { inject } from 'inversify';
import { TYPES } from '../types';
import { ILoggerService } from './interface/logger.Interface';

export abstract class BaseController {
	private readonly _router: Router;

	constructor(@inject(TYPES.LoggerService) private readonly loggerService: ILoggerService) {
		this._router = Router();
	}

	get router(): Router {
		return this._router;
	}

	public bindRoutes(routes: IRoute[]) {
		for (const route of routes) {
			this.loggerService.log(`[${route.method}] ${route.path}`);
			const middlewares = route.middlewares?.map((m) => m.execute.bind(m));
			const handler = route.func.bind(this);
			const pipeline = middlewares ? [...middlewares, handler] : handler;
			this._router[route.method](route.path, pipeline);
		}
	}
}
