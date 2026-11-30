import { beforeEach, describe, expect, it, vi } from "vitest";
import { PAGES_BASE_PATH, PAGES_ORIGIN, validateServerOrigin } from "@/lib/pages-deployment";
import { handlePagesContact } from "@/lib/contact-http.server";

const { save } = vi.hoisted(() => ({ save: vi.fn() }));
vi.mock("@/lib/contact.server", () => ({ saveContactSubmission: save }));
const data = { name: "Pages visitor", email: "pages@example.com", company: "Studio", details: "I would like to discuss a brand video." };
function request(origin = PAGES_ORIGIN, body = data) {
  return new Request("https://portfolio.example/api/public/contact", {
    method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}
describe("GitHub Pages deployment", () => {
  beforeEach(() => { vi.clearAllMocks(); save.mockResolvedValue({ success: true }); });
  it("uses the requested maria-soares repository subdirectory", () => {
    expect(PAGES_BASE_PATH).toBe("/maria-soares/");
  });
  it("allows only a public HTTPS server origin without credentials", () => {
    expect(validateServerOrigin("https://portfolio.example")).toBe("https://portfolio.example");
    for (const url of ["http://portfolio.example", "https://user:password@portfolio.example", "https://portfolio.example/private", "https://portfolio.example?key=value"]) {
      expect(() => validateServerOrigin(url)).toThrow();
    }
  });
  it("stores Pages messages through the existing storage function", async () => {
    const response = await handlePagesContact(request());
    expect(response.status).toBe(201);
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe("https://dudasoarer.github.io");
    expect(save).toHaveBeenCalledExactlyOnceWith(data);
    expect(await response.json()).toEqual({ success: true });
  });
  it("supports browser preflight without saving a message", async () => {
    const response = await handlePagesContact(new Request("https://portfolio.example/api/public/contact", { method: "OPTIONS", headers: { Origin: PAGES_ORIGIN } }));
    expect(response.status).toBe(204);
    expect(response.headers.get("Access-Control-Allow-Methods")).toBe("POST, OPTIONS");
    expect(save).not.toHaveBeenCalled();
  });
  it("rejects other browser origins without saving", async () => {
    expect((await handlePagesContact(request("https://other.example"))).status).toBe(403);
    expect(save).not.toHaveBeenCalled();
  });
  it("rejects invalid input without saving", async () => {
    expect((await handlePagesContact(request(PAGES_ORIGIN, { ...data, email: "invalid" }))).status).toBe(400);
    expect(save).not.toHaveBeenCalled();
  });
  it("does not confirm success if the storage server fails", async () => {
    save.mockRejectedValue(new Error("Unavailable"));
    const response = await handlePagesContact(request());
    expect(response.status).toBe(503);
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe(PAGES_ORIGIN);
    expect(await response.json()).toEqual({ error: "Could not save message" });
  });
});