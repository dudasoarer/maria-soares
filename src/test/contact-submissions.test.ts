import { beforeEach, describe, expect, it, vi } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
import { saveContactSubmission } from "@/lib/contact.server";

const { insert, from } = vi.hoisted(() => {
  const insert = vi.fn();
  return { insert, from: vi.fn(() => ({ insert })) };
});
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { from } }));

const submission = {
  name: "Creative Partner",
  email: "partner@example.com",
  company: "Studio",
  details: "I'd like to discuss an event coverage project.",
};

describe("Contact submissions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    insert.mockResolvedValue({ error: null });
  });

  it("stores each contact message in contact_submissions before confirming success", async () => {
    await expect(saveContactSubmission(submission)).resolves.toEqual({ success: true });
    expect(from).toHaveBeenCalledWith("contact_submissions");
    expect(insert).toHaveBeenCalledExactlyOnceWith(submission);
  });

  it("does not confirm receipt when saving fails", async () => {
    insert.mockResolvedValue({ error: { message: "Unavailable" } });
    await expect(saveContactSubmission(submission)).rejects.toThrow("could not be saved");
  });

  it("rejects invalid email on the server without storing the message", async () => {
    await expect(saveContactSubmission({ ...submission, email: "invalid" })).rejects.toThrow();
    expect(insert).not.toHaveBeenCalled();
  });

  it("only accepts the form fields, not browser-supplied ownership or destinations", () => {
    expect(contactSchema.safeParse({ ...submission, recipient: "other@example.com" }).success).toBe(false);
  });

  it("preserves the existing 2000-character project-details limit", () => {
    expect(contactSchema.safeParse({ ...submission, details: "x".repeat(2000) }).success).toBe(true);
    expect(contactSchema.safeParse({ ...submission, details: "x".repeat(2001) }).success).toBe(false);
  });
});