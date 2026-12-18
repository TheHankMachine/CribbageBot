import { registerSlashCommand, shutdown } from '../../bot.js';
import { GuildMember, MessageFlags, SlashCommandBuilder } from 'discord.js';
import { Constants } from '../../constants.js';
import { replyEphemeral } from '../../common/ephemeral.js';
import { setUserData, wipeDb } from '../../common/db.js';
import { EXIT_CODES } from './shutdown.js';
import { Player } from '../../common/player/player.js';
import { initDeck } from '../../common/player/internal/deck.js';


registerSlashCommand(
    new SlashCommandBuilder().setName("i-would-like-to-reset-this-user")
        .setDescription("resets a user (just balance and deck)")
        .addMentionableOption(option => option.setName('target')
            .setDescription(`the user you want to reset`)
            .setRequired(true)
        ),
    async (interaction) => {
        if (interaction.user.id != process.env.ADMIN_USER_ID) {
            await replyEphemeral(interaction, "this is an admin only command");
            return;
        }

        const target = interaction.options.getMember("target") as GuildMember;

        if (!target) {
            await replyEphemeral(interaction, "target is null");
            return;
        }

        await setUserData(target.user.id, "balance", 0n);
        await setUserData(target.user.id, "deck", initDeck());

        await replyEphemeral(interaction, `reset ${target.toString()}`);
    }
);