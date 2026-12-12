import { AppRoute, WishStep } from "../enums";

export const WISH_FLOW = [
    { step : WishStep.Balloons, route : AppRoute.Balloons, label : 'Balloons' },
    { step : WishStep.Cake, route : AppRoute.Cake, label : 'Cake' },
    { step : WishStep.Memories, route : AppRoute.Memories, label : 'Memories' },
    { step : WishStep.Letter, route : AppRoute.Letter, label : 'Letter' },
    { step : WishStep.Wish, route : AppRoute.Wish, label : 'Wish' }
]