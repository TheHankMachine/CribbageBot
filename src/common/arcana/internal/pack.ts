import { Constants } from "../../../constants.js";
import { getJsonFile, setJsonFile } from "../../db.js";
import { Arcana } from "../arcana.js";
import { Prng } from "./prng.js";
import { TarotCard } from "./types.js";

const PACK_SIZE = 3;
const FALLBACK_PACK_COST = 60;

// greedy instance. extremely cheap; just a single number field
var prngInstance = new Prng();
export function getPack(): TarotCard[] {
    prngInstance.seed(Constants.today() + process.env.DISCORD_TOKEN);
    const cards = Arcana.all();
    return Array.from({ length: PACK_SIZE }, _ => cards[Math.floor(prngInstance.next() * cards.length)]);
}

export async function getPackCost(): Promise<number> {
    return await getJsonFile<number>("arcana-pack-cost", FALLBACK_PACK_COST);
}

export async function setPackCost(cost: number) {
    await setJsonFile<number>("arcana-pack-cost", cost);
}
