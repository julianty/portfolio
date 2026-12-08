import getChatResponse from "./workers";
import { systemPrompt } from "@/components/home/chatbox/messageContext";
import type { Message } from "@/components/home/chatbox/types";

// Never hit the live Cloudflare worker from tests: every real request is a
// paid Claude call. Stub fetch for every test in this file.
const fetchMock = jest.fn();

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockResolvedValue({
    json: async () => ({ reply: "stubbed reply" }),
  });
  global.fetch = fetchMock as unknown as typeof fetch;
});

describe("getChatResponse", () => {
  it("returns the parsed response body with property 'reply'", async () => {
    const response = await getChatResponse("hello");
    expect(response).toEqual({ reply: "stubbed reply" });
  });

  it("POSTs the prompt, history and system prompt as JSON to the worker", async () => {
    const history: Message[] = [{ role: "user", content: "earlier" }];

    await getChatResponse("hello", history);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://curly-rain-484c.alexanderjulianty.workers.dev/");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "Content-Type": "application/json" });
    expect(JSON.parse(init.body)).toEqual({
      prompt: "hello",
      history,
      system: systemPrompt,
    });
  });
});
