import { ContainerModule, ContainerModuleLoadOptions } from "inversify";
import { IEventRepository } from "./interface/event.repository.interface";
import { TYPES } from "../types";
import { EventRepository } from "./event.repository";
import { IEventService } from "./interface/event.service.interface";
import { EventService } from "./event.service";
import { EventModel } from "./event.model";
import { Model } from "../common/base.model";


export const bindEvent = new ContainerModule((options: ContainerModuleLoadOptions) => {
	options.bind<IEventRepository>(TYPES.EventRepository).to(EventRepository)               
	options.bind<IEventService>(TYPES.EventService).to(EventService)       
	options.bind<Model>(TYPES.Models).to(EventModel);        
})