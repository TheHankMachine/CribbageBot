import { expect, test } from "vitest";
import { Rank } from "./rank.js";

test("standard ranks are only standard ranks", () => {
    expect(Rank.standard()).toEqual(["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]);
});
