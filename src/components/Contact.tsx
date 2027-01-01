import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';
import { SkillMarquee } from './SkillMarquee';

interface ContactProps {
  onBackToTop: () => void;
}

// Base64-encoded email so bots don't scrape raw plaintext from the UI;
// decoded on copy / mailto click so visitors get the real email address.
const EMAIL_B64 = 'a3JpdGVzaC5iaG9qbmFnYXJAZ21haWwuY29t';

function decodeEmail(): string {
  return window.atob(EMAIL_B64);
}

export function Contact({ onBackToTop }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [mailTriggered, setMailTriggered] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(decodeEmail());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleSendEmail() {
    const email = decodeEmail();
    const subject = encodeURIComponent('Hello Kritesh — Portfolio Inquiry');
    const mailtoUrl = `mailto:${email}?subject=${subject}`;

    // Trigger native mailto handler cleanly via an ephemeral anchor
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Also copy email to clipboard as a seamless fallback if no OS mail app is set
    navigator.clipboard?.writeText(email).catch(() => {});
    setMailTriggered(true);
    window.setTimeout(() => setMailTriggered(false), 2500);
  }

  return (
    <section
      id="contact"
      className="relative flex min-h-full flex-col justify-between pt-14 pb-0"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(52,211,153,0.10),transparent_55%)]" />

      <div className="relative mx-auto flex w-full max-w-[1520px] flex-1 flex-col items-center justify-center px-5 py-6 text-center sm:px-8 lg:px-12">
        <Reveal delayMs={0}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-panel px-3.5 py-1.5 font-mono text-xs text-emerald-300">
            <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
            {PROFILE.regionCode} · Pune, India · AVAILABLE
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <h2 className="mb-4 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
            Let&apos;s build something
            <br />
            <span className="text-cloud-gradient">unbreakable</span>
          </h2>
        </Reveal>

        <Reveal delayMs={140}>
          <p className="mb-8 max-w-lg text-sm text-slate-400 sm:text-base">
            Open to conversations on Site Reliability Engineering, Cloud Architecture, Observability,
            and high-scale operational automation.
          </p>
        </Reveal>

        {/* Copyable Base64 Command Bar (copies decoded real email) */}
        <Reveal delayMs={200}>
          <div className="mb-8 inline-flex max-w-full flex-col items-center gap-3 rounded-xl border border-border bg-panel p-2.5 shadow-2xl sm:flex-row sm:pl-5">
            <code className="break-all px-2 font-mono text-xs text-emerald-300 sm:text-sm">
              $ echo {EMAIL_B64} | base64 -d
            </code>
            <MagneticButton
              as="button"
              variant="primary"
              label={copied ? 'COPIED ✓' : 'Copy Email'}
              hoverLabel={copied ? 'COPIED ✓' : 'base64 -d'}
              onClick={handleCopyEmail}
              className="uppercase tracking-wider"
            />
          </div>
        </Reveal>

        {/* Direct Links with Magnetic Pull + Rolling Command + SRE Bracket Lock-On */}
        <Reveal delayMs={250}>
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              as="a"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              variant="bracket"
              label="LinkedIn ↗"
              hoverLabel="open linkedin"
            />

            <MagneticButton
              as="a"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="bracket"
              label="GitHub ↗"
              hoverLabel="git remote -v"
            />

            <MagneticButton
              as="button"
              onClick={handleSendEmail}
              variant="bracket"
              label={mailTriggered ? 'Mail Opened ✓' : 'Send Email ↗'}
              hoverLabel={mailTriggered ? 'Email Copied ✓' : 'mailto:kritesh'}
            />

            <MagneticButton
              as="a"
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="bracket"
              label="Resume PDF ↗"
              hoverLabel="open resume.pdf"
            />
          </div>
        </Reveal>

        {/* Back to Top Button */}
        <Reveal delayMs={300}>
          <MagneticButton
            as="button"
            variant="bracket"
            label="↑ Back to Top"
            hoverLabel="cd ~/overview"
            onClick={onBackToTop}
            className="text-emerald-400"
          />
        </Reveal>
      </div>

      {/* Full-Window Floating Brand Logos */}
      <Reveal delayMs={220} className="relative w-full">
        <SkillMarquee />
      </Reveal>
    </section>
  );
}
