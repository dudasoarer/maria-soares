import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Instagram, Linkedin, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { contactSchema as schema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { validateServerOrigin } from "@/lib/pages-deployment";
import { profile } from "@/content/site";
import { Reveal } from "./Reveal";

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.12V9.77a5.68 5.68 0 1 0 4.91 5.63V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z" />
    </svg>
  );
}

const field = "w-full border-0 border-b border-primary-foreground/30 bg-transparent px-0 py-3 text-lg text-primary-foreground placeholder:text-primary-foreground/40 focus:border-primary-foreground focus:outline-hidden transition-colors";

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const sendContact = useServerFn(submitContact);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const r = schema.safeParse(Object.fromEntries(fd));
    if (!r.success) {
      const errs: Errors = {};
      for (const i of r.error.issues) {
        const k = i.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitError("");
    setPending(true);
    try {
      if (import.meta.env.MODE === "github-pages") {
        const origin = validateServerOrigin(import.meta.env["VITE_LOVABLE_SITE_URL"] ?? "");
        const response = await fetch(`${origin}/api/public/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(r.data),
          credentials: "omit",
          signal: AbortSignal.timeout(20000),
        });
        if (!response.ok) throw new Error("Message could not be saved");
        const result: unknown = await response.json();
        if (!result || typeof result !== "object" || !("success" in result) || result.success !== true) {
          throw new Error("Message could not be saved");
        }
      } else {
        await sendContact({ data: r.data });
      }
      form.reset();
      setSent(true);
    } catch {
      setSubmitError("Your message could not be sent. Please try again or email me directly.");
    } finally {
      setPending(false);
    }
  }

  const socials = [
    { label: "Email", href: `mailto:${profile.email}`, icon: Mail, text: profile.email },
    { label: "Instagram", href: profile.instagram, icon: Instagram, text: `Instagram · ${profile.handle}` },
    { label: "TikTok", href: profile.tiktok, icon: TikTok, text: `TikTok · ${profile.handle}` },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, text: "LinkedIn" },
  ];

  return (
    <section id="contact" className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-primary py-24 text-primary-foreground lg:py-20">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full border border-primary-foreground/15" />
      <div className="contact-grid relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-foreground/70">Let's work together</p>
          <h2 className="mt-6 font-serif text-5xl leading-[1.05] sm:text-7xl">
            Have a story to tell? <em>Let's create it together.</em>
          </h2>
          <p className="mt-8 max-w-md text-lg text-primary-foreground/80">
            I'm always excited to collaborate with brands, agencies and creative teams looking for meaningful and engaging content.
          </p>
          <ul className="mt-12 space-y-4">
            {socials.map(({ label, href, icon: Icon, text }) => (
              <li key={label}>
                <a href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer" className="group inline-flex items-center gap-4 text-lg">
                  <Icon className="h-5 w-5" />
                  <span className="border-b border-transparent transition-colors group-hover:border-primary-foreground">{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-6">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="flex h-full flex-col justify-center border border-primary-foreground/25 p-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground text-primary"><Check className="h-6 w-6" /></span>
                <h3 className="mt-8 font-serif text-4xl">Thank you — message received.</h3>
                <p className="mt-4 text-primary-foreground/80">Thank you for sharing your project with me.</p>
                <Button variant="link" onClick={() => setSent(false)} className="mt-8 self-start px-0 text-sm text-primary-foreground underline underline-offset-4">Send another message</Button>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} noValidate className="contact-form space-y-8">
                {([
                  ["name", "Name", "text", "Your name"],
                  ["email", "Email", "email", "you@brand.com"],
                  ["company", "Company", "text", "Brand or agency (optional)"],
                ] as const).map(([n, l, t, ph]) => (
                  <div key={n}>
                    <label htmlFor={n} className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">{l}</label>
                    <input id={n} name={n} type={t} placeholder={ph} maxLength={n === "name" ? 100 : n === "email" ? 255 : 120} disabled={pending} className={field} aria-invalid={!!errors[n]} />
                    {errors[n] && <p className="mt-2 text-sm text-lavender">{errors[n]}</p>}
                  </div>
                ))}
                <div>
                  <label htmlFor="details" className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Project Details</label>
                  <textarea id="details" name="details" rows={4} maxLength={2000} disabled={pending} placeholder="Tell me about your brand, goals and timeline" className={`${field} resize-none`} aria-invalid={!!errors.details} />
                  {errors.details && <p className="mt-2 text-sm text-lavender">{errors.details}</p>}
                </div>
                {submitError && <p role="alert" className="text-sm text-primary-foreground">{submitError}</p>}
                <Button type="submit" disabled={pending} aria-busy={pending} className="group h-auto min-h-12 w-full gap-3 whitespace-normal bg-primary-foreground px-8 py-4 text-sm font-semibold text-primary transition hover:bg-navy hover:text-navy-foreground sm:w-auto">
                  {pending ? "Sending…" : "Let's Talk About Your Project"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
      <footer className="contact-footer relative mx-auto mt-16 flex w-full max-w-7xl flex-col justify-between gap-4 border-t border-primary-foreground/20 px-6 pt-8 text-sm text-primary-foreground/70 sm:flex-row lg:mt-12 lg:px-10">
        <span className="font-serif tracking-[0.3em]">MARIA SOARES</span>
        <span>© {new Date().getFullYear()} — UGC Creator & Audiovisual Producer</span>
      </footer>
    </section>
  );
}
