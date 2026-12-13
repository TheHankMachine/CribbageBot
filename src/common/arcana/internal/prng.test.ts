import { describe, expect, it, test } from "vitest";
import { Prng } from "./prng.js"

function normalcdf(mean: number, sigma: number, to: number) {
    var z = (to - mean) / Math.sqrt(2 * sigma * sigma);
    var t = 1 / (1 + 0.3275911 * Math.abs(z));
    var a1 = 0.254829592;
    var a2 = -0.284496736;
    var a3 = 1.421413741;
    var a4 = -1.453152027;
    var a5 = 1.061405429;
    var erf = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
    var sign = 1;
    if (z < 0) {
        sign = -1;
    }
    return (1 / 2) * (1 + sign * erf);
}

// these tests do not matter and do not mean anything
// I just wanted to do some statistics

describe("Prng", () => {

    const prng = new Prng();

    function testSampledProbability(p: number, n: number, seed: number) {
        it(`${n} binomial random events at p=${p.toFixed(2)} did not statistically significantly deviate from the expectation`, () => {
            prng.seed(seed);

            let samples = 0;
            for (let i = 0; i < n; i++) samples += +(prng.next() < p);

            const sampleMean = p;
            const sampleStdev = Math.sqrt(p * (1 - p) / n);
            const observed = samples / n;
            const oneSidedPScore = normalcdf(sampleMean, sampleStdev, observed);
            const pScore = 0.5 - Math.abs(0.5 - oneSidedPScore);

            // console.log(sampleMean, observed, pScore)

            expect(pScore).toBeGreaterThan(0.05 / 2);
        })
    }

    for (let p = 0.05; p < 1; p += 0.05) {
        testSampledProbability(p, 1_000, 534);
    }

});