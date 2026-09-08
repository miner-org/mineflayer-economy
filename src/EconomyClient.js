const EventEmitter = require("events");
const { v4: uuid } = require("uuid");
const { WebSocket } = require("ws");

class EconomyClient extends EventEmitter {
  #bot;

  constructor(bot, options = {}) {
    super();

    this.#bot = bot;

    /**
     * @type {import ("./types/ClientOptions").ClientOptions}
     */
    this.options = options;
    this.ws = new WebSocket(options.url);
    this.ready = false;
    this.pending = new Map();

    this.ws.on("open", () => this._authenticate());
    this.ws.on("message", (data) => this._handleMessage(data.toString()));
    this.ws.on("close", () => (this.ready = false));
  }

  _authenticate() {
    this.ws.send(
      JSON.stringify({
        type: "auth",
        token: this.options.token,
        botUUID: this.#bot._client.uuid,
      }),
    );
  }

  _handleMessage(msg) {
    const packet = JSON.parse(msg);
    if (packet.type === "auth_ok") {
      this.ready = true;
      this.emit("ready");
      return;
    }

    if (packet.type === "response" && packet.id) {
      const cb = this.pending.get(packet.id);
      if (cb) {
        this.pending.delete(packet.id);
        cb(packet.data);
      }
      return;
    }

    if (packet.type === "event") {
      this.emit(packet.event, packet.data);
    }
  }

  request(action, payload = {}) {
    if (!this.ready) return Promise.reject("Economy not authenticated");

    return new Promise((resolve) => {
      const id = uuid();
      this.pending.set(id, resolve);
      this.ws.send(JSON.stringify({ type: "request", id, action, payload }));
    });
  }

  sell(itemName, amount) {
    return this.request("sell", { material: itemName, amount });
  }

  getBalance() {
    return this.request("balance");
  }
}

module.exports = EconomyClient;
