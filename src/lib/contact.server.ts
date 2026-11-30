import { contactSchema } from "./contact-schema";

export async function saveContactSubmission(input: unknown) {
  const data = contactSchema.parse(input);
  // This public form exposes only a validated insert, never a read or arbitrary operation.
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("contact_submissions").insert(data);
  if (error) throw new Error("Your message could not be saved. Please try again.");
  return { success: true };
}