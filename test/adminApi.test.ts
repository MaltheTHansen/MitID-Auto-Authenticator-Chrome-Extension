import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchAdminToken } from "../src/mitid/adminApi.js";

afterEach(() => vi.unstubAllGlobals());

describe("fetchAdminToken", () => {
  it("sends grant_type as a form body, not in the query string", async () => {
    const fetchMock = vi.fn(async () => Response.json({ access_token: "token-1" }));
    vi.stubGlobal("fetch", fetchMock);

    const token = await fetchAdminToken({ clientId: "id", clientSecret: "secret" });

    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(token).toBe("token-1");
    expect(url).toBe("https://pp.mitid.dk/mitid-administrative-idp/oauth/token");
    expect(init.headers).toMatchObject({
      Authorization: `Basic ${btoa("id:secret")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    });
    expect(String(init.body)).toBe("grant_type=client_credentials");
  });
});
