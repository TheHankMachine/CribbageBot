function stringHash(s: string) {
    let hash = 0;
    for (const char of s) {
        hash = (hash << 5) - hash + char.charCodeAt(0);
        hash |= 0;
    }
    return hash;
}

type SeedableTypes = number | string | any;

export class Prng {
    private state: number = 0;

    constructor(seed?: SeedableTypes) {
        this.seed(seed);
    }

    public seed(seed: SeedableTypes) {
        if (typeof seed === "string") {
            this.state = stringHash(seed);
        } else if (typeof seed === "number") {
            this.state = seed | 0
        } else {
            this.state = +(seed as any) | 0;
        }
    }

    /**
     * @returns random number x in range [0, 1)
     */
    public next() {
        // splitmix32
        this.state |= 0;
        this.state = this.state + 0x9e3779b9 | 0;
        let t = this.state ^ this.state >>> 16;
        t = Math.imul(t, 0x21f0aaad);
        t = t ^ t >>> 15;
        t = Math.imul(t, 0x735a2d97);
        return ((t = t ^ t >>> 15) >>> 0) / 4294967296;
    }
}
