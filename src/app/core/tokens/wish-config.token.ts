import { InjectionToken } from "@angular/core";
import { BIRTHDAY_WISH } from "../constants/wish.constant";

export const WISH_CONFIG = new InjectionToken('WISH_CONFIG', {
    providedIn: 'root',
    factory: () => BIRTHDAY_WISH, 
});