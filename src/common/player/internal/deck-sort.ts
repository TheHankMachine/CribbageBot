import { Card, Deck } from "../../card/card.js";

const STANDARD_RANK_ORDER: Card.Rank[] = [ "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K" ];
const STANDARD_RANK_INDECES: Record<Card.Rank, number> = {}; STANDARD_RANK_ORDER.forEach((e, i) => STANDARD_RANK_INDECES[e] = i);

export function sortDeck(deck: Deck) {
    deck.sort((a, b) => {
        if (a.suit != b.suit) return a.suit - b.suit;

        const aValue = Card.getRankValue(a);
        const bValue = Card.getRankValue(b);

        if (aValue != bValue) {
            return aValue - bValue;
        }

        const aRankIndex = STANDARD_RANK_INDECES[a.rank] ?? -1;
        const bRankIndex = STANDARD_RANK_INDECES[b.rank] ?? -1;

        return aRankIndex - bRankIndex;
    });
}
