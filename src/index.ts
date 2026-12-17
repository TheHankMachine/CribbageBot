// import "./commands/ping.js";
// import "./commands/shop.js"

import { getCommandLineOptions } from "./startup.js";


import "./commands/admin/shutdown.js"
import "./commands/admin/wipe-db.js"

const options = getCommandLineOptions();
if (options["startup"] !== "hibernate") {
    require("./commands/admin/bestow.js");

    require("./commands/nick.js")
    require("./commands/charity.js")

    require("./commands/ephemeral/balance.js")
    require("./commands/ephemeral/deck.js")

    require("./commands/cribbage.js")

    require("./commands/trade.js")
    require("./commands/arcana.js")
}

import { start } from "./bot.js"
start();