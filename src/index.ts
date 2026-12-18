// import "./commands/ping.js";
// import "./commands/shop.js"

import { getCommandLineOptions } from "./startup.js";


import "./commands/admin/shutdown.js"
import "./commands/admin/reset-user.js";
import "./commands/admin/wipe-db.js"
import "./commands/admin/bestow.js";
import "./commands/admin/peek.js";
import "./commands/admin/reset-day.js";


const options = getCommandLineOptions();
if (options["startup"] !== "hibernate") {

    require("./commands/nick.js");
    require("./commands/charity.js");

    require("./commands/ephemeral/balance.js");
    require("./commands/ephemeral/deck.js");

    require("./commands/cribbage.js");

    require("./commands/trade.js");
    require("./commands/arcana.js");
}

import { start } from "./bot.js"
start();