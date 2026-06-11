import { CoinGeckoPriceStore } from "./index";
import { MemoryKVStore } from "@keplr-wallet/common";

describe("Test CoinGeckoPriceStore", () => {
  it("should be initialized without throwing even if the base URL is invalid", async () => {
    // The base URL can be replaced by an environment variable at build time,
    // so it is possible for it to be an invalid URL.
    // In that case, the store should still be constructable and initializable
    // instead of throwing "Failed to construct 'URL'".
    // https://github.com/chainapsis/keplr-wallet/issues/1143
    const store = new CoinGeckoPriceStore(
      new MemoryKVStore("test"),
      {
        usd: {
          currency: "usd",
          symbol: "$",
          maxDecimals: 2,
          locale: "en-US",
        },
      },
      "usd",
      {
        baseURL: "invalid base url",
        throttleDuration: 0,
      }
    );

    await expect(store.init()).resolves.not.toThrow();
    expect(store.isInitialized).toBe(true);

    expect(() => {
      (store as any).getCacheKey();
    }).not.toThrow();
  });
});
