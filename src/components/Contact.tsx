import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { PRESET_PROJECT_TYPE_EVENT, PROJECT_TYPES, SITE, SOCIALS, type ProjectType } from "../data/content";
import { sendContactMessage } from "../lib/contact";
import { useCopy } from "../lib/hooks";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

/* --------------------------------- form --------------------------------- */

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "loading" | "success" | "error";

const EMPTY: FormValues = { name: "", email: "", projectType: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.projectType) errors.projectType = "Please choose a project type.";
  if (values.message.trim().length < 10) errors.message = "Tell me a little more — at least 10 characters.";
  return errors;
}

const inputBase =
  "w-full rounded-lg border bg-white/80 px-3.5 py-2.5 text-[14.5px] text-ink-900 placeholder:text-ink-400 transition-colors duration-200 focus:border-emerald-500 focus:outline-none dark:bg-ink-950/60 dark:text-ink-50 dark:placeholder:text-ink-500";

function ContactForm() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  /* Listen for the "Discuss a WordPress Project" preset from the services section */
  useEffect(() => {
    const handler = (event: Event) => {
      const type = (event as CustomEvent<ProjectType>).detail;
      setValues((v) => ({ ...v, projectType: type }));
      setErrors((e) => ({ ...e, projectType: undefined }));
      setTouched((t) => ({ ...t, projectType: true }));
      setStatus((s) => (s === "success" ? "idle" : s));
    };
    window.addEventListener(PRESET_PROJECT_TYPE_EVENT, handler);
    return () => window.removeEventListener(PRESET_PROJECT_TYPE_EVENT, handler);
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: validate({ ...values, [name]: value })[name as keyof FormValues] }));
    }
  };

  const onBlur = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name as keyof FormValues] }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, projectType: true, message: true });
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    setServerMessage("");
    try {
      const result = await sendContactMessage(values);
      if (result.ok) {
        setStatus("success");
        setServerMessage(result.message);
      } else {
        setStatus("error");
        setServerMessage(result.message);
      }
    } catch {
      setStatus("error");
      setServerMessage("Something went wrong while sending. Please email me directly instead.");
    }
  };

  const fieldError = (key: keyof FormValues) => (touched[key] && errors[key] ? errors[key] : undefined);

  if (status === "success") {
    return (
      <SpotlightCard className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-white/70 p-10 text-center dark:bg-ink-900/70">
        <motion.span
          initial={reduce ? undefined : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500"
        >
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </motion.span>
        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink-900 dark:text-ink-50">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-ink-300">{serverMessage}</p>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setTouched({});
            setErrors({});
            setStatus("idle");
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-ink-300 px-4 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-ink-600 dark:text-ink-200 dark:hover:text-emerald-400"
        >
          Send another message
        </button>
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard className="h-full rounded-2xl border border-ink-200 bg-white/70 p-6 sm:p-8 dark:border-ink-800 dark:bg-ink-900/70">
      <form onSubmit={onSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-semibold text-ink-700 dark:text-ink-200">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Ada Lovelace"
              value={values.name}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={Boolean(fieldError("name"))}
              aria-describedby={fieldError("name") ? "contact-name-error" : undefined}
              className={`${inputBase} ${
                fieldError("name")
                  ? "border-red-400/70 dark:border-red-400/50"
                  : "border-ink-200 focus:border-emerald-500 dark:border-ink-700"
              }`}
            />
            {fieldError("name") ? (
              <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {fieldError("name")}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-[13px] font-semibold text-ink-700 dark:text-ink-200">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ada@company.com"
              value={values.email}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={Boolean(fieldError("email"))}
              aria-describedby={fieldError("email") ? "contact-email-error" : undefined}
              className={`${inputBase} ${
                fieldError("email")
                  ? "border-red-400/70 dark:border-red-400/50"
                  : "border-ink-200 focus:border-emerald-500 dark:border-ink-700"
              }`}
            />
            {fieldError("email") ? (
              <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {fieldError("email")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="contact-type" className="mb-1.5 block text-[13px] font-semibold text-ink-700 dark:text-ink-200">
            Project type
          </label>
          <select
            id="contact-type"
            name="projectType"
            value={values.projectType}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(fieldError("projectType"))}
            aria-describedby={fieldError("projectType") ? "contact-type-error" : undefined}
            className={`${inputBase} appearance-none ${values.projectType ? "" : "text-ink-400 dark:text-ink-500"} ${
              fieldError("projectType")
                ? "border-red-400/70 dark:border-red-400/50"
                : "border-ink-200 focus:border-emerald-500 dark:border-ink-700"
            }`}
          >
            <option value="" disabled>
              Select a project type…
            </option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type} className="text-ink-900 dark:text-ink-50">
                {type}
              </option>
            ))}
          </select>
          {fieldError("projectType") ? (
            <p id="contact-type-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {fieldError("projectType")}
            </p>
          ) : null}
        </div>

        <div className="mt-5">
          <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-semibold text-ink-700 dark:text-ink-200">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="What are you building? Timelines, goals, links — anything that helps."
            value={values.message}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(fieldError("message"))}
            aria-describedby={fieldError("message") ? "contact-message-error" : undefined}
            className={`${inputBase} resize-y ${
              fieldError("message")
                ? "border-red-400/70 dark:border-red-400/50"
                : "border-ink-200 focus:border-emerald-500 dark:border-ink-700"
            }`}
          />
          {fieldError("message") ? (
            <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {fieldError("message")}
            </p>
          ) : null}
        </div>

        <AnimatePresence>
          {status === "error" ? (
            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-lg border border-red-400/30 bg-red-500/[0.06] px-3.5 py-2.5 text-[13px] text-red-700 dark:text-red-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {serverMessage}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-ink-400 dark:text-ink-400">
            Replies {SITE.responseTime.replace("within", "within ~")} · no spam, ever
          </p>
          <button
            type="submit"
            disabled={status === "loading"}
            className="group inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                Send Message
              </>
            )}
          </button>
        </div>
      </form>
    </SpotlightCard>
  );
}

/* --------------------------------- section --------------------------------- */

export default function Contact() {
  const [copied, copy] = useCopy();

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Info column */}
        <div>
          <SectionHeading
            titleId="contact-title"
            eyebrow="08 · Contact"
            title="Have a project in mind?"
            description="Let's build a reliable application, high-performance website, or flexible WordPress solution tailored to your goals."
          />

          <Reveal delay={0.15} className="mt-9 space-y-3">
            {/* Email + copy */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-ink-200 bg-white/70 px-4 py-3.5 transition-colors hover:border-emerald-500/35 dark:border-ink-800 dark:bg-ink-900/70">
              <a href={`mailto:${SITE.email}`} className="group flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/[0.1] text-emerald-600 dark:text-emerald-400">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-ink-400">Email</span>
                  <span className="block truncate text-sm font-semibold text-ink-800 group-hover:text-emerald-600 dark:text-ink-100 dark:group-hover:text-emerald-400">
                    {SITE.email}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => copy(SITE.email)}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-all duration-200 ${
                  copied
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "border-ink-200 text-ink-500 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-ink-700 dark:text-ink-300 dark:hover:text-emerald-400"
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            {/* Socials */}
            {[
              { icon: Github, label: "GitHub", data: SOCIALS[0] },
              { icon: Linkedin, label: "LinkedIn", data: SOCIALS[1] },
            ].map(({ icon: Icon, label, data }) => (
              <a
                key={label}
                href={data.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-ink-200 bg-white/70 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/35 dark:border-ink-800 dark:bg-ink-900/70"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink-100 text-ink-600 transition-colors group-hover:bg-emerald-500/[0.1] group-hover:text-emerald-600 dark:bg-ink-800 dark:text-ink-200 dark:group-hover:text-emerald-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-ink-400">{label}</span>
                    <span className="block text-sm font-semibold text-ink-800 dark:text-ink-100">{data.handle}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-500" aria-hidden="true" />
              </a>
            ))}

            {/* Availability */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] px-4 py-3.5">
              <p className="flex items-center gap-2.5 text-sm font-semibold text-ink-800 dark:text-ink-100">
                <span className="animate-pulse-dot inline-block h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Available for new projects
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-[13px] text-ink-500 dark:text-ink-300">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                Typical response {SITE.responseTime} · {SITE.location}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Form column */}
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
