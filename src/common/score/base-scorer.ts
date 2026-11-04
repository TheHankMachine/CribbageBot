import { Constants } from "../../constants.js";
import { Card, Hand } from "../card/card.js"

const MIN_RUN_LENGTH = 3;

/**
 * Only support base cribbage scoring rules.
 * 
 * Special ranks and modifiers are not supported, 
 * with the exception of 0 being added to the run order and wild suit.
 */
export class BaseScorer {
		
	private rankCount: Record<Card.Rank, number> = {};
    private sumPossibilities: bigint[];
	
    private handNonSuitCounts: 	Record<Card.Suit, number> = new Array(Card.Suit.length).fill(0);
    private handJackSuitCounts: Record<Card.Suit, number> = new Array(Card.Suit.length).fill(0);
	private cutSuitCounts: 		Record<Card.Suit, number> = new Array(Card.Suit.length).fill(0);

	private cutJackCount: number = 0;
	private cardCount: number = 0;

    constructor(hand: Hand = [], cut: Card[] = []) {
        this.sumPossibilities = new Array(15 + 1).fill(0n);
        this.sumPossibilities[0] = 1n;

		hand.forEach(card => this.addHandCard(card));
		cut.forEach(card => this.addCutCard(card));
    }

    public addHandCard(card: Card): void {
        this.maintainRankCount(card);
        this.maintainSumPossibilities(card);
        this.maintainHandFlush(card);

		this.cardCount += 1;

        if (card.rank == 'J') {
            this.handJackSuitCounts[card.suit] += 1;
        }
    }

    public addCutCard(card: Card): void {
		this.maintainRankCount(card);
		this.maintainSumPossibilities(card);
		this.maintainCutFlush(card);

		if (card.rank == 'J') {
			this.cutJackCount += 1;
		}
	}

    private maintainRankCount(card: Card): void {
        this.rankCount[card.rank] = (this.rankCount[card.rank] ?? 0) + 1;
    }

    private maintainSumPossibilities(card: Card): void {
        const value = Card.getRankValue(card);
		if (value < 0 || value > 15) return;
        for (let j = 15; j >= value; j--) {
        	this.sumPossibilities[j] += this.sumPossibilities[j - value];
        }
    }

	private maintainHandFlush(card: Card): void {
		for (const suit of Card.Suit.basic()) {
			// +=+! is cursed
			this.handNonSuitCounts[suit] += +!Card.isSuit(card, suit);
		}
	}

	private maintainCutFlush(card: Card): void {
		for (const suit of Card.Suit.basic()) {
			this.cutSuitCounts[suit] += +Card.isSuit(card, suit);
		}
	}

	public getRunScore(): bigint {
		let score: bigint = 0n;
		let numPermutations: bigint = 1n;
		let runLength = 0;
		for (const rank of Card.Rank.RUN_ORDER) {
			if (!(rank in this.rankCount)) {
				if (runLength >= MIN_RUN_LENGTH) {
					score += BigInt(runLength) * numPermutations;
				}
				numPermutations = 1n;
				runLength = 0;
			} else {
				numPermutations *= BigInt(this.rankCount[rank]);
				runLength += 1;
			}
		}
		if (runLength >= MIN_RUN_LENGTH) {
			score += BigInt(runLength) * numPermutations;
		}
		return score;
	}

	public getPairScore(): bigint {
		let score = 0;
		for (let rankIndex in this.rankCount) {
			score += (this.rankCount[rankIndex] - 1) * this.rankCount[rankIndex];
		}
		return BigInt(score);
	}

	public getFifteensScore(): bigint {
	    return 2n * this.sumPossibilities[15];
 	}

	public getFlushScore(): bigint {
		let flushScore = 0;
		for (const suit of Card.Suit.basic()) {
			if (this.handNonSuitCounts[suit] == 0) {
				flushScore = Math.max(
					flushScore,
					this.cardCount + this.cutSuitCounts[suit]
				);
			}
		}

		return BigInt(flushScore);
	}

	public getNobsScore(): bigint {
		let score = 0;
		for (const suit of Card.Suit.basic()) {
			score += this.handJackSuitCounts[suit] * this.cutSuitCounts[suit];
		}
		score += this.handJackSuitCounts[Card.Suit.WILD];
		return BigInt(score);
	}

	public getNibsScore(): bigint {
		return 2n * BigInt(this.cutJackCount);
	}
}