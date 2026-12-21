"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(portfolio.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = portfolio.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                05 / Contact
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Get in touch
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {portfolio.contactMessage}
              </p>

              {/* Email box with one-click copy */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${portfolio.email}`}
                  className="inline-flex h-12 cursor-pointer items-center justify-between gap-3 rounded-md border border-border bg-background px-4 font-mono text-sm text-foreground transition-colors hover:border-accent/60 hover:bg-surface-hover sm:justify-start"
                >
                  <span>{portfolio.email}</span>
                  <span className="inline-flex items-center gap-1.5 rounded border border-border bg-surface px-2 py-0.5 font-sans text-xs font-medium text-muted">
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Copied
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>

                <a
                  href={`mailto:${portfolio.email}`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>

              {/* Social links */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Toast notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-surface px-4 py-2.5 text-sm font-medium text-foreground shadow-lg transition-all duration-200 ${
          copied
            ? "translate-y-0 opacity-100"
            : "translate-y-3 opacity-0"
        }`}
      >
        <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
        <span>Email copied to clipboard</span>
      </div>
    </section>
  );
}
