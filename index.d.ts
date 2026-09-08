import { EconomyClient } from "./src/types/EconomyClient";
import { ClientOptions } from "./src/types/ClientOptions";
import { Bot } from "mineflayer";

interface BotWarPlugin {
  client: EconomyClient;
  connect(options: ClientOptions): void;
}

declare module "@miner-org/mineflayer-economy" {
  export default function loader(bot: Bot): void;
}

declare module "mineflayer" {
  interface Bot {
    economy: BotWarPlugin;
  }
}
