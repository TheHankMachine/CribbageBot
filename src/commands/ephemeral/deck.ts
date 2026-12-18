import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import { registerSlashCommand } from '../../bot.js';
import { ansiWrap } from '../../common/impersonate.js';
import { Card } from '../../common/card/card.js';
import { Player } from '../../common/player/player.js';
import { User } from '../../common/user.js';

export async function getDeckDisplay(user: User) {
    const deck = await Player.getAndSortDeck(user);
    const suitBuckets: Card[][] = Array.from({ length: Card.Suit.length }, () => []);

    deck.forEach(card => suitBuckets[card.suit].push(card));

    return suitBuckets
        .map((cards) => Card.Display.getSmallCardDisplay(cards))
        .join("\n")
        .trim();
}

registerSlashCommand(
    new SlashCommandBuilder().setName("deck")
        .setDescription("shows you, and only you, your deck"),
    async (interaction) => {

        await interaction.reply({
            content: ansiWrap(await getDeckDisplay(interaction.user)),
            flags: MessageFlags.Ephemeral
        });

    }
);
