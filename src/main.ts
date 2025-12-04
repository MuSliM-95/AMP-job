import { Container, ContainerModule, ContainerModuleLoadOptions } from 'inversify';
import { TYPES } from './types';
import { ILoggerService } from './common/interface/logger.Interface';
import { LoggerService } from './common/services/logger.service';
import { App } from './app';
import { IDotenvService } from './common/interface/dotenv.interface';
import { DotenvService } from './common/services/dotenv.service';
import { IErrorMiddleware } from './common/interface/errorMiddleware.interface';
import { ErrorMiddleware } from './common/middlewares/errorMiddleware';
import { IPostgreSQL } from './config/interfaces/postgresql.interface';
import { PostgreSQL } from './config/db';
import { bindBooking } from './bookings/main';
import { bindEvent } from './events/main';

interface IBootstrapReturn {
	app: App;
	appContainer: Container;
}

const appBindings = new ContainerModule((options: ContainerModuleLoadOptions) => {
	options.bind<App>(TYPES.Application).to(App);
	options.bind<ILoggerService>(TYPES.LoggerService).to(LoggerService).inSingletonScope();
	options.bind<IDotenvService>(TYPES.DotenvService).to(DotenvService).inSingletonScope();
	options.bind<IErrorMiddleware>(TYPES.ErrorMiddleware).to(ErrorMiddleware);
	options.bind<IPostgreSQL>(TYPES.PostgreSQL).to(PostgreSQL).inSingletonScope();

	
});

async function bootstrap(): Promise<IBootstrapReturn> {
	const appContainer = new Container();

	appContainer.load(appBindings, bindEvent, bindBooking);

	const app = appContainer.get<App>(TYPES.Application);

	await app.init();

	return {
		app,
		appContainer,
	};
}

export const boot = bootstrap();
