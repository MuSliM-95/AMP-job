import { NextFunction, Request, Response } from 'express';

export interface IEventController {
	eventCreate(req: Request, res: Response, next: NextFunction): Promise<void>;
}
