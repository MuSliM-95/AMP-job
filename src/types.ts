export const TYPES = {
	Application: Symbol.for('App'),
	LoggerService: Symbol.for('ILoggerService'),
	DotenvService: Symbol.for('IDotenvService'),
	ErrorMiddleware: Symbol.for('IErrorMiddleware'),
	PostgreSQL: Symbol.for('PostgreSQL'),
	Models: Symbol.for('Models'),
	BookingController: Symbol.for('BookingController'),
	BookingRepository: Symbol.for('BookingRepository'),
	BookingService: Symbol.for('BookingService'),
	EventService: Symbol.for('EventService'),
	EventRepository: Symbol.for('EventRepository'),
	EventController: Symbol.for('EventController'),
};
