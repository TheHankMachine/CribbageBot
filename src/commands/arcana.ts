import { registerOnAddReactionHandler, registerOnRemoveReactionHandler, registerSlashCommand } from "../bot.js";
import { Message, SlashCommandBuilder, TextChannel, User } from "discord.js"
import { ansiWrap, editImpersonatedMessage, sendLocationMessage } from "../common/impersonate.js"
import { getUserData, setUserData } from "../common/db.js";
import { addReactionAndStore, clearMessage, sendLocationReactionMessage } from "../common/reactions/reaction-message.js";
import { Arcana } from "../common/arcana/arcana.js";
import { shuffle } from "../common/player/internal/deck.js";
import { replyEphemeral } from "../common/ephemeral.js";
import { ReactionButton } from "../common/reactions/reaction-button.js";
import { Player } from "../common/player/player.js";
import { Card, Hand } from "../common/card/card.js";
import { Constants } from "../constants.js";


// TODO: split this and other long commands into multiple files

const N_TAROT_PER_PULL = 3;
const HAND_SIZE = 5;

type ArcanaCommandData = {
    tarots: Arcana.TarotCard[];
    hand: Hand,
    handMessageId: string,
    tarotSelectedIndex: number,
    handSelectedIndices: number[]
}


registerSlashCommand(
    new SlashCommandBuilder().setName("arcana")
        .setDescription('opens an arcana pack'),
    async (interaction) => {

        const response = await interaction.reply('suspending disbelief...');
        response.delete();

        const cost = await Arcana.getPackCost();

        await sendLocationReactionMessage(
            interaction.user,
            "arcana-tarot-confirm",
            interaction.channel as TextChannel,
            "The Court",
            `Today's arcana pack costs ${cost} ${Constants.CURRENCY_NAME}`,
            [
                ReactionButton.Emojis.CONFIRM,
                ReactionButton.Emojis.DENY,
            ]
        );

    }
);

registerOnAddReactionHandler("arcana-tarot-confirm", async (user, reaction) => {

    if (ReactionButton.isDenial(reaction)) {
        await reaction.message.delete();
        return;
    }

    const today = Constants.today();
    const lastPlayed = await getUserData<string>(user.id, "arcana:date", "");

    if (
        today == lastPlayed 
        && user.id != process.env.ADMIN_USER_ID
        && !process.env.ADMIN_EVERYONE
    ) {
        await reaction.users.remove(user);
        return;
    }

    await setUserData<string>(user.id, "arcana:date", today);

    const cost = await Arcana.getPackCost();
    if (!(await Player.tryPurchase(user, cost))) {
        await reaction.users.remove(user);
        return;
    }

    const tarots = Arcana.getPack();

    let content = "";
    content += tarots.map((card, i) => `${i + 1}. ${card}: ${Arcana.getDescription(card)} (select ${Arcana.getNSelect(card)})`).join("\n")
    content += "\n" + Arcana.getDisplay(tarots);

    const deck = await Player.getDeck(user, true);
    const hand = deck.slice(0, HAND_SIZE);

    await sendLocationReactionMessage(
        user,
        "arcana-tarot",
        reaction.message.channel as TextChannel,
        "The Court",
        content,
        tarots.map((_, i) => ReactionButton.getEmojiFromNumber(i + 1))
    );

    const message = await sendLocationMessage(
        user,
        reaction.message.channel as TextChannel,
        "The Court",
        Card.Display.getLargeHandDisplay(hand)
    );

    await setUserData<ArcanaCommandData>(user.id, "arcana", {
        tarots: tarots,
        hand: hand,
        handMessageId: message.id,
        tarotSelectedIndex: -1,
        handSelectedIndices: []
    });

    await reaction.message.delete();
});

registerOnAddReactionHandler("arcana-tarot", async (user, reaction) => {
    const data = await getUserData<ArcanaCommandData>(user.id, "arcana", {} as ArcanaCommandData);
    if (data.hand == undefined) return;

    const i = ReactionButton.getNumber(reaction) - 1;
    if (i <= -1 || i >= data.tarots.length) return;

    const handMessage = reaction.message.channel.messages.resolve(data.handMessageId);
    if (!handMessage) return;

    const tarot = data.tarots[i];
    let content = "";
    content += `${tarot}: ${Arcana.getDescription(tarot)}`;
    content += "\n" + Arcana.getDisplay([tarot]);
    content += "\n" + `select ${Arcana.getNSelect(tarot)}:`


    editImpersonatedMessage(
        reaction.message as Message,
        ansiWrap(content)
    );

    await clearMessage(user, "arcana-tarot", reaction.message as Message, true);

    // if the tarot card is select 0, don't bother with hand selection
    if (Arcana.getNSelect(tarot) == 0) {
        doArcana(user, data, tarot, reaction.message.channel as TextChannel);
        return;
    }

    await addReactionAndStore(
        user,
        "arcana-hand",
        handMessage,
        data.hand.map((card, i) => ReactionButton.getEmojiFromNumber(i + 1, card.suit))
    );

    data.tarotSelectedIndex = i;
    await setUserData<ArcanaCommandData>(user.id, "arcana", data);
});



async function doArcana(user: User, data: ArcanaCommandData, tarot: Arcana.TarotCard, channel: TextChannel) {
    const result = await Arcana.doCallback(tarot, user, data.hand, data.handSelectedIndices)

    sendLocationMessage(
        user,
        channel,
        "The Court",
        `${tarot} disintegrates\n` + result
    );
}


registerOnAddReactionHandler("arcana-hand", async (user, reaction) => {
    const data = await getUserData<ArcanaCommandData>(user.id, "arcana", {} as ArcanaCommandData);
    if (data.hand == undefined) return;

    const i = ReactionButton.getNumber(reaction) - 1;
    if (i <= -1 || i >= data.hand.length) return;

    const tarot = data.tarots[data.tarotSelectedIndex];
    if (data.handSelectedIndices.includes(i)) {
        reaction.users.remove(user);
        return;
    }
    data.handSelectedIndices.push(i);

    await setUserData<ArcanaCommandData>(user.id, "arcana", data);

    if (data.handSelectedIndices.length == Arcana.getNSelect(tarot)) {
        clearMessage(user, "arcana-hand", reaction.message as Message, false);

        doArcana(user, data, tarot, reaction.message.channel as TextChannel);
        // const result = await Arcana.doCallback(tarot, user, data.hand, data.handSelectedIndices)

        // sendLocationMessage(
        //     user,
        //     reaction.message.channel as TextChannel,
        //     "The Court",
        //     `${tarot} disintegrates\n` + result
        // );

    }

});


registerOnRemoveReactionHandler("arcana-hand", async (user, reaction) => {
    const data = await getUserData<ArcanaCommandData>(user.id, "arcana", {} as ArcanaCommandData);
    if (data.hand == undefined) return;

    const i = ReactionButton.getNumber(reaction) - 1;
    if (i <= -1 || i >= data.hand.length) return;

    const j = data.handSelectedIndices.indexOf(i);
    if (j != -1) return;

    data.handSelectedIndices.splice(j, 1);

    await setUserData<ArcanaCommandData>(user.id, "arcana", data);
});