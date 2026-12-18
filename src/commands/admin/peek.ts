import { registerSlashCommand, shutdown } from '../../bot.js';
import { GuildMember, MessageFlags, SlashCommandBuilder } from 'discord.js';
import { Constants } from '../../constants.js';
import { replyEphemeral } from '../../common/ephemeral.js';
import { Player } from '../../common/player/player.js';
import { getDeckDisplay } from '../ephemeral/deck.js';
import { getBalance } from '../../common/player/internal/balance.js';
import { ansiWrap } from '../../common/impersonate.js';

registerSlashCommand(
    new SlashCommandBuilder().setName("peek")
        .setDescription(`lets you peek at user data`)
        .addMentionableOption(option => option.setName('target')
            .setDescription(`the user you want to peek at`)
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

        await replyEphemeral(interaction, `${target.toString()}:\n${ansiWrap([
            (await getBalance(target.user)) + " " + Constants.CURRENCY_NAME,
            await getDeckDisplay(target.user)
        ].join("\n"))}`);
    }
);