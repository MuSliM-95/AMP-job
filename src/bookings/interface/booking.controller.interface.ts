import { NextFunction, Request, Response } from "express";

export interface IBookingController {
	reserve(req: Request, res: Response, next: NextFunction): Promise<void>
}