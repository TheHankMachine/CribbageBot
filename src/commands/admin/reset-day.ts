import { registerSlashCommand, shutdown } from '../../bot.js';
import { GuildMember, MessageFlags, SlashCommandBuilder } from 'discord.js';
import { Constants } from '../../constants.js';
import { replyEphemeral } from '../../common/ephemeral.js';
import { setUserData, wipeDb } from '../../common/db.js';

registerSlashCommand(
    new SlashCommandBuilder().setName("allow-extra-play")
        .setDescription("lets the target play Cribbage again today")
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

        await setUserData<string>(target.user.id, "date", "");

        interaction.reply(`Gave ${target.toString()} another Cribbage play`);
    }
);
