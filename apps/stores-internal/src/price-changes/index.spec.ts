import { Price24HChangesStore } from "./index";
import { MemoryKVStore } from "@keplr-wallet/common";

describe("Test Price24HChangesStore", () => {
  it("should be initialized without throwing even if the base URL is invalid", async () => {
    // The base URL is built from "KEPLR_EXT_TX_HISTORY_BASE_URL" which can be
    // an empty string if it is not provided at build time.
    // In that case, the store should still be constructable and initializable
    // instead of throwing "Failed to construct 'URL'".
    // https://github.com/chainapsis/keplr-wallet/issues/1143
    const store = new Price24HChangesStore(new MemoryKVStore("test"), {
      baseURL: "",
      uri: "/price/changes/24h",
      throttleDuration: 0,
    });

    await expect(store.init()).resolves.not.toThrow();
    expect(store.isInitialized).toBe(true);

    expect(() => {
      (store as any).getCacheKey();
    }).not.toThrow();
  });
});
