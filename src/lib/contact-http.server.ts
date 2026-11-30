import { PAGES_ORIGIN } from "./pages-deployment";
import { contactSchema } from "./contact-schema";

export async function handlePagesContact(request: Request): Promise<Response> {
  // Anonymous insert-only form: CORS restricts browsers, not authenticated people or bots.
  if (request.headers.get("origin") !== PAGES_ORIGIN) {
    return Response.json({ error: "Origin not allowed" }, { status: 403 });
  }
  const headers = {
    "Access-Control-Allow-Origin": PAGES_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
    "Cache-Control": "no-store",
  };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers });
  if (request.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") {
    return Response.json({ error: "JSON required" }, { status: 415, headers });
  }
  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > 20000) {
    return Response.json({ error: "Message too large" }, { status: 413, headers });
  }
  let input: unknown;
  try { input = JSON.parse(body); } catch {
    return Response.json({ error: "Invalid message" }, { status: 400, headers });
  }
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return Response.json({ error: "Invalid message" }, { status: 400, headers });
  try {
    const { saveContactSubmission } = await import("./contact.server");
    await saveContactSubmission(parsed.data);
    return Response.json({ success: true }, { status: 201, headers });
  } catch {
    return Response.json({ error: "Could not save message" }, { status: 503, headers });
  }
}
