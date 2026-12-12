import { RandomUtil } from './random-util';

export class ConfettiGenerator {
    constructor(private readonly colors: readonly string[]) {}

    generate(count:number) {
        return Array.from({length : count}, (_,id) => ({
            id,
            left : RandomUtil.between(0,100),
            delay: RandomUtil.between(0,4),
            duration: RandomUtil.between(3,6),
            color: RandomUtil.pick(this.colors),
            size: RandomUtil.between(6,12),
            rotation: RandomUtil.between(0,360)
        }))
    }
}