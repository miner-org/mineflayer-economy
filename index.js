const EconomyPlugin = require("./src/EconomyPlugin");

function loader(bot) {
  bot.economy = new EconomyPlugin(bot);
}

module.exports = loader;
