import { registerSlashCommand, shutdown } from '../../bot.js';
import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import { Constants } from '../../constants.js';
import { replyEphemeral } from '../../common/ephemeral.js';

export const EXIT_CODES: Record<string, number> = {
    restart: 0,
    terminate: 0x48,  // HALT in hexidecimal
    rebuild:   0x4d,  // MAKE in hexicdecimal
    gitpull:   0x50,  // PULL in hexicdecimal
    hibernate: 0x53,  // HIBERNATE in hexicdecimal
} as const;


registerSlashCommand(
    new SlashCommandBuilder().setName("shutdown")
        .setDescription("shuts down the bot")
        .addStringOption(option => option.setName('action')
            .setDescription('action')
            .setRequired(true)
            .addChoices(
                { name: 'restart',      value: 'restart' },
                { name: 'terminate',    value: 'terminate' },
                { name: 'rebuild',      value: "rebuild" },
                { name: 'pull changes', value: "gitpull" },
                { name: 'hibernate',    value: "hibernate" }
            )
        ),
    async (interaction) => {
        if (interaction.user.id != process.env.ADMIN_USER_ID) {
            await replyEphemeral(interaction, "this is an admin only command");
            return;
        }

        const action = interaction.options.getString('action')!;
        const exitCode = EXIT_CODES[action] ?? 0;

        let response = "shutting down...";
        if (action == "terminate") {
            response = "https://klipy.com/gifs/spy-tf2-30";
        } else if (action == "hibernate") {
            response = "zzz...";
        } else if (action == "gitpull"){
            response = "pulling changes...";
        }

        await interaction.reply(response);
        await shutdown();
        process.exit(exitCode);   
    }
);