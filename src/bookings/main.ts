import { ContainerModule, ContainerModuleLoadOptions } from "inversify";
import { TYPES } from "../types";
import { BookingController } from "./booking.controller";
import { BookingModels } from "./booking,model";
import { Model } from "../common/base.model";
import { BookingRepository } from "./booking.repository";
import { IBookingRepository } from "./interface/booking.repository.interface";
import { IBookingController } from "./interface/booking.controller.interface";
import { BookingService } from "./booking.service";
import { IBookingService } from "./interface/booking.service.interface";
import { IEventController } from "../events/interface/event.controller.interface";
import { EventController } from "../events/events.controller";


export const bindBooking = new ContainerModule((options: ContainerModuleLoadOptions) => {
	options.bind<Model>(TYPES.Models).to(BookingModels),
    options.bind<IBookingController>(TYPES.BookingController).to(BookingController)
    options.bind<IBookingRepository>(TYPES.BookingRepository).to(BookingRepository)
    options.bind<IBookingService>(TYPES.BookingService).to(BookingService)
    options.bind<IEventController>(TYPES.EventController).to(EventController)
})