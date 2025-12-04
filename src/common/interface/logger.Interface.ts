
export interface ILoggerService {
	log(...arg: unknown[]): void

	warn(...erg: unknown[]): void

	error(...arg: unknown[]): void
}