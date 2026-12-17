import { registerSlashCommand, shutdown } from '../../bot.js';
import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import { Constants } from '../../constants.js';
import { replyEphemeral } from '../../common/ephemeral.js';
import { wipeDb } from '../../common/db.js';
import { EXIT_CODES } from './shutdown.js';


registerSlashCommand(
    new SlashCommandBuilder().setName("i-would-like-to-wipe-the-db")
        .setDescription("wipes the database")
        .addBooleanOption(option => option.setName('confirmation')
            .setDescription('i really want to do this')
            .setRequired(true)
        ),
    async (interaction) => {
        if (interaction.user.id != process.env.ADMIN_USER_ID) {
            await replyEphemeral(interaction, "this is an admin only command");
            return;
        }

        const confirmation = interaction.options.getBoolean('confirmation')!;
        if (!confirmation) {
            await replyEphemeral(interaction, "confirmation was falsy");
            return;
        }

        await wipeDb();
        await interaction.reply("db wiped\nrestarting");
        await shutdown();
        process.exit(EXIT_CODES.rebuild);           
    }
);