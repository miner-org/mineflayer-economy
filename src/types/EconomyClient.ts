import TypedEmitter from "typed-emitter";

export interface EconomyClientEvents {
  ready(): void | Promise<void>;
}

export interface EconomyClient extends TypedEmitter<EconomyClientEvents> {
  request<T = unknown>(
    action: string,
    payload?: Record<string, unknown>,
  ): Promise<T>;

  /**
   * Returns the balance of the bot's owner
   */
  getBalance(): Promise<{ balance: number }>;

  /**
   * 
   * @param itemName The name of the item to sell i.e item.name
   * @param amount The amount of that item to sell
   */
  sell(
    itemName: string,
    amount: number,
  ): Promise<{ paid: number; amountSold: number }>;
}
