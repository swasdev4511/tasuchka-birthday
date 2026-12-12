export class RandomUtil {
    static between(min: number, max: number) {
        return min + Math.random() * (max-min);
    }

    static pick<T>(items: readonly T[]): T {
        return items[Math.floor(Math.random() * items.length)];
    }
}
