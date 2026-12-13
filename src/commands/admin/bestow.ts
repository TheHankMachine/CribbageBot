import { registerSlashCommand, shutdown } from '../../bot.js';
import { GuildMember, MessageFlags, SlashCommandBuilder } from 'discord.js';
import { Constants } from '../../constants.js';
import { replyEphemeral } from '../../common/ephemeral.js';
import { Player } from '../../common/player/player.js';

registerSlashCommand(
    new SlashCommandBuilder().setName("bestow")
        .setDescription(`bestows ${Constants.CURRENCY_NAME} to the target`)
        .addMentionableOption(option => option.setName('target')
            .setDescription(`the user you want to trade with`)
            .setRequired(true)
        )
        .addIntegerOption(option => option.setName("amount")
            .setDescription(`amount of ${Constants.CURRENCY_NAME} to give to the target`)
            .setRequired(true)
        ),
    async (interaction) => {
        if (interaction.user.id != process.env.ADMIN_USER_ID) {
            await replyEphemeral(interaction, "this is an admin only command");
            return;
        }

        const target = interaction.options.getMember("target") as GuildMember;
        const amount = interaction.options.getInteger("amount");

        if (!amount) {
            await replyEphemeral(interaction, "amount is falsy");
            return;
        }
        
        if (!target) {
            await replyEphemeral(interaction, "target is null");
            return;
        }

        await Player.giveMoney(target, amount);
        await replyEphemeral(interaction, `gave ${target.toString()} ${amount} ${Constants.CURRENCY_NAME}`)
    }
);