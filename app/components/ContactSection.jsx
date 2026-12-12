"use client";

import { useState } from "react";
import { PROFILE } from "../data/portfolio";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMsg(`Email: ${PROFILE.email}`);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setStatusMsg("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your name or organization.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg("Please enter a message of at least 10 characters.");
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nReply-To: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatusMsg(
      `Opening your default email app to send to ${PROFILE.email}. If nothing opens, copy the email address on the left.`
    );
  }

  return (
    <section id="contact" className="py-16 md:py-24 px-4 max-w-5xl mx-auto">
      <div className="bg-white border-4 border-black shadow-hard-xl p-6 md:p-8 lg:p-12 relative reveal mt-8">
        <div className="absolute -top-7 left-4 md:-left-6 bg-neo-yellow border-4 border-black px-4 md:px-6 py-2 shadow-hard rotate-[-3deg]">
          <span className="font-black text-base md:text-xl uppercase">
            Get In Touch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 contact-grid pt-4">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-4 leading-[0.95]">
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
                  type="button"
                  onClick={handleCopyEmail}
                  className="bg-neo-white border-2 border-black px-3 py-1.5 font-mono text-xs font-bold hover:bg-neo-green transition-colors shadow-hard-sm cursor-hover"
                >
                  {copied ? "COPIED!" : "COPY"}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-neo-black text-white flex items-center justify-center border-2 border-black shrink-0">
                  <i className="ri-map-pin-line text-xl" aria-hidden="true" />
                </div>
                <span className="text-sm sm:text-base md:text-lg font-bold font-mono">
                  {PROFILE.university} · {PROFILE.location}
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
            <div className="flex flex-col">
              <label
                htmlFor="contact-name"
                className="font-mono font-bold mb-1 uppercase text-xs"
              >
                Your Name / Company
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Recruiter / Engineer / Team"
                required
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
                id="contact-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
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
                id="contact-message"
                name="message"
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share opportunity or collaboration details..."
                required
                className="bg-white border-2 border-black p-3 font-mono text-sm font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all resize-none"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="font-mono text-xs font-bold text-red-700 bg-red-100 border-2 border-red-700 p-2.5"
              >
                {errorMsg}
              </p>
            )}

            {statusMsg && (
              <p
                role="status"
                className="font-mono text-xs font-bold text-black bg-neo-green/30 border-2 border-black p-2.5"
              >
                {statusMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-neo-blue text-white font-black text-base md:text-lg py-3.5 border-2 border-black shadow-hard hover:bg-neo-black hover:translate-y-0.5 hover:shadow-none transition-all cursor-hover uppercase"
            >
              Compose Email
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
