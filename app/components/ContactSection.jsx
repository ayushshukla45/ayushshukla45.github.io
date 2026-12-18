"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolio";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "").trim();
const SUBMIT_TIMEOUT_MS = 10000;

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fallbackCopied, setFallbackCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const submitAbortRef = useRef(null);
  const copyTimerRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (submitAbortRef.current) submitAbortRef.current.abort();
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMsg(`Copy email manually: ${PROFILE.email}`);
    }
  }

  async function handleFallbackCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setFallbackCopied(true);
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = setTimeout(
        () => setFallbackCopied(false),
        2500
      );
    } catch {
      setErrorMsg(
        `Unable to access clipboard. Please email ${PROFILE.email} directly.`
      );
    }
  }

  function clearFieldError(field) {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMsg("");
    setStatusMsg("");
    setFallbackCopied(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const nextErrors = {};
    if (trimmedName.length < 2) {
      nextErrors.name =
        "Please enter your name or company (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email =
        "Please enter a valid email address (e.g., name@company.com).";
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message =
        "Please enter a message of at least 10 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorMsg(nextErrors.name || nextErrors.email || nextErrors.message);
      if (nextErrors.name && nameRef.current) nameRef.current.focus();
      else if (nextErrors.email && emailRef.current) emailRef.current.focus();
      else if (nextErrors.message && messageRef.current)
        messageRef.current.focus();
      return;
    }

    setFieldErrors({});
    setName(trimmedName);
    setEmail(trimmedEmail);
    setMessage(trimmedMessage);

    if (botcheck) {
      return;
    }

    if (!WEB3FORMS_KEY) {
      setErrorMsg(
        `Contact form service key is not configured. Please email ${PROFILE.email} directly.`
      );
      return;
    }

    if (submitAbortRef.current) {
      submitAbortRef.current.abort();
    }
    const controller = new AbortController();
    submitAbortRef.current = controller;
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, SUBMIT_TIMEOUT_MS);

    setIsSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          botcheck: "",
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `New Portfolio Message from ${trimmedName}`,
        }),
      });

      const data = await response.json().catch(() => null);
      if (response.ok && data?.success === true) {
        setStatusMsg(
          `Message delivered to ${PROFILE.email}. Thank you for reaching out!`
        );
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setErrorMsg(
          data?.message ||
            `Could not submit your message right now. Please copy ${PROFILE.email} and email directly.`
        );
      }
    } catch (err) {
      if (err?.name === "AbortError" && !timedOut) {
        return;
      }
      setErrorMsg(
        timedOut
          ? `Request timed out while sending your message. Please copy ${PROFILE.email} and email directly.`
          : `Network error while sending your message. Please copy ${PROFILE.email} and email directly.`
      );
    } finally {
      clearTimeout(timeoutId);
      if (submitAbortRef.current === controller) {
        submitAbortRef.current = null;
      }
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24 px-4 max-w-5xl mx-auto"
    >
      <div className="bg-white border-4 border-black shadow-hard-xl p-6 md:p-8 lg:p-12 relative reveal mt-8">
        <div className="absolute -top-7 left-4 md:-left-6 bg-neo-yellow border-4 border-black px-4 md:px-6 py-2 shadow-hard rotate-[-3deg]">
          <span className="font-black text-base md:text-xl uppercase">
            Get In Touch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 contact-grid pt-4">
          <div>
            <h2
              id="contact-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-4 leading-[0.95]"
            >
              Let&apos;s Connect.
            </h2>
            <p className="font-mono text-sm md:text-base mb-6 text-gray-700 leading-relaxed">
              Open to software engineering internships, product engineering
              roles, applied AI/ML projects, and hackathon collaborations.
            </p>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-11 h-11 bg-neo-black text-white flex items-center justify-center border-2 border-black shrink-0">
                  <i className="ri-mail-line text-xl" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <a
                    id="contact-email-link"
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm sm:text-base md:text-lg font-bold hover:bg-neo-yellow transition-colors break-all underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  id="contact-copy-email-btn"
                  type="button"
                  aria-label={
                    copied
                      ? `Copied ${PROFILE.email}`
                      : `Copy ${PROFILE.email}`
                  }
                  onClick={handleCopyEmail}
                  className="bg-neo-white border-2 border-black px-3 py-1.5 font-mono text-xs font-bold hover:bg-neo-green transition-colors shadow-hard-sm cursor-hover"
                >
                  {copied ? "COPIED!" : "COPY"}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied || fallbackCopied
                    ? `${PROFILE.email} copied to clipboard.`
                    : ""}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-neo-black text-white flex items-center justify-center border-2 border-black shrink-0">
                  <i className="ri-map-pin-line text-xl" aria-hidden="true" />
                </div>
                <span className="text-sm sm:text-base md:text-lg font-bold font-mono">
                  {PROFILE.university}, India
                </span>
              </div>

              <div className="pt-3 flex flex-wrap gap-2.5">
                <a
                  href="https://www.linkedin.com/in/urayushshukla/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neo-blue text-white border-2 border-black px-4 py-2 font-mono text-xs font-bold uppercase hover:bg-black transition-colors shadow-hard-sm"
                >
                  LinkedIn →
                </a>
                <a
                  href="https://github.com/ayushshukla45"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neo-black text-white border-2 border-black px-4 py-2 font-mono text-xs font-bold uppercase hover:bg-neo-yellow hover:text-black transition-colors shadow-hard-sm"
                >
                  GitHub →
                </a>
              </div>
            </div>
          </div>

          <form
            id="contact-form"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 bg-gray-50 p-4 sm:p-6 border-2 border-black"
          >
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="hidden"
            />
            <div className="flex flex-col">
              <label
                htmlFor="contact-name"
                className="font-mono font-bold mb-1 uppercase text-xs"
              >
                Your Name / Company
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError("name");
                }}
                placeholder="Recruiter / Engineer / Team"
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={
                  fieldErrors.name ? "contact-error-alert" : undefined
                }
                className="bg-white border-2 border-black p-3 font-mono text-sm font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-email"
                className="font-mono font-bold mb-1 uppercase text-xs"
              >
                Your Email
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError("email");
                }}
                placeholder="you@company.com"
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={
                  fieldErrors.email ? "contact-error-alert" : undefined
                }
                className="bg-white border-2 border-black p-3 font-mono text-sm font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-message"
                className="font-mono font-bold mb-1 uppercase text-xs"
              >
                Message
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows="4"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFieldError("message");
                }}
                placeholder="Share opportunity or collaboration details..."
                required
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={
                  fieldErrors.message ? "contact-error-alert" : undefined
                }
                className="bg-white border-2 border-black p-3 font-mono text-sm font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all resize-none"
              />
            </div>

            {errorMsg && (
              <div
                id="contact-error-alert"
                role="alert"
                className="font-mono text-xs font-bold text-red-700 bg-red-100 border-2 border-red-700 p-3 space-y-2"
              >
                <p>{errorMsg}</p>
                <button
                  id="contact-fallback-copy-btn"
                  type="button"
                  onClick={handleFallbackCopyEmail}
                  className="inline-block bg-black text-white px-3 py-1.5 border border-black hover:bg-neo-yellow hover:text-black transition-colors uppercase"
                >
                  {fallbackCopied
                    ? "Copied Email!"
                    : `Copy ${PROFILE.email}`}
                </button>
              </div>
            )}

            {statusMsg && (
              <p
                id="contact-status-box"
                role="status"
                aria-live="polite"
                className="font-mono text-xs font-bold text-black bg-neo-green/30 border-2 border-black p-3"
              >
                {statusMsg}
              </p>
            )}

            <button
              id="contact-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-neo-blue text-white font-black text-base md:text-lg py-3.5 border-2 border-black shadow-hard hover:bg-neo-black hover:translate-y-0.5 hover:shadow-none transition-all cursor-hover uppercase disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-neo-blue"
            >
              {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
