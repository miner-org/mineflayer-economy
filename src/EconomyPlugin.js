const EconomyClient = require("./EconomyClient.js");

class EconomyPlugin {
  #bot;
  constructor(bot) {
    this.#bot = bot;
    this.client = null;
  }

  /**
   *
   * @param {import("./types/ClientOptions.js").ClientOptions} options
   */
  connect(options) {
    this.client = new EconomyClient(this.#bot, options);
  }
}

module.exports = EconomyPlugin;
