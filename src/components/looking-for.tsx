import { Check, Download, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { contactChannels, lookingFor, profile } from "@/data/profile";
import { ChannelLink } from "./channel-link";

/** "Open to work" block right under the hero: what I want and what I bring. */
export function LookingFor() {
  const email = contactChannels.find((c) => c.id === "email");
  const whatsapp = contactChannels.find((c) => c.id === "whatsapp");

  return (
    <section aria-labelledby="looking-for-title" id="looking-for" className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 md:pt-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-emerald-500/30 bg-surface p-6 shadow-2xl shadow-black/10 sm:p-10 dark:bg-surface/70">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent" aria-hidden />

        <p className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
          {profile.statusShort}
        </p>
        <h2
          id="looking-for-title"
          className="mt-4 max-w-3xl font-display text-[clamp(1.75rem,7vw,3.25rem)] font-extrabold leading-[1] tracking-[-0.03em]"
        >
          {lookingFor.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{lookingFor.lead}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <dl className="grid gap-px self-start overflow-hidden rounded-2xl border border-line bg-line">
            {lookingFor.wants.map((w) => (
              <div key={w.label} className="grid grid-cols-[5.5rem_1fr] gap-3 bg-surface p-4 dark:bg-surface-2/60">
                <dt className="text-sm text-muted">{w.label}</dt>
                <dd className="font-medium">{w.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <h3 className="text-sm font-semibold">What I bring</h3>
            <ul className="mt-3 space-y-2.5">
              {lookingFor.brings.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span className="text-fg/90">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {email && (
            <ChannelLink
              channel={email}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 font-medium text-bg transition-opacity hover:opacity-85"
            >
              <Mail className="size-4" aria-hidden /> Email me
            </ChannelLink>
          )}
          {whatsapp && (
            <ChannelLink
              channel={whatsapp}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 font-medium transition-colors hover:border-[#25D366] hover:text-[#25D366]"
            >
              <FaWhatsapp className="size-4" aria-hidden /> WhatsApp
            </ChannelLink>
          )}
          <a
            href={profile.resumePdf}
            download="Itay-Twito-CV.pdf"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 font-medium transition-colors hover:border-cyan hover:text-cyan"
          >
            <Download className="size-4" aria-hidden /> Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
