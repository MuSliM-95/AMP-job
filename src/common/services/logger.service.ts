import { ILoggerService } from "../interface/logger.Interface";
import { Logger, ILogObj } from 'tslog'


export class LoggerService implements ILoggerService {
    private logger: Logger<ILogObj>
	constructor() {
		const loggerTemplate = '{{yyyy}}-{{mm}}-{{dd}} {{hh}}:{{MM}}:{{ss}} {{logLevelName}}: ';
		this.logger = new Logger({ prettyLogTemplate: loggerTemplate });
	}

	public log(...args: unknown[]): void {
		this.logger.info(...args)
	}

	public warn(...args: unknown[]): void {
		this.logger.warn(...args)
	}

	public error(...args: unknown[]): void {
		this.logger.error(...args)
	}
} 