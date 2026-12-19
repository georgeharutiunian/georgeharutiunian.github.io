import { ArrowUpRight, Phone } from "lucide-react";
import { LinkedInIcon, TelegramIcon, WhatsAppIcon } from "@/components/ui/BrandIcon";
import { formspreeEndpoint } from "@/config";
import { identity, links, sectionCopy, secondaryPhoto } from "@/content/profile";
import { Photo } from "@/components/ui/Photo";
import { Magnetic } from "@/components/motion/Magnetic";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";

export function Contact({
  index,
  hasSecondaryPhoto,
}: {
  index: string;
  hasSecondaryPhoto: boolean;
}) {
  const linkedinHandle = links.linkedin
    .replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, "")
    .replace(/\/$/, "");
  const channels = [
    {
      href: links.tel,
      label: "Call",
      detail: links.phoneDisplay,
      icon: <Phone aria-hidden="true" className="size-4" />,
      external: false,
    },
    {
      href: links.whatsapp,
      label: "WhatsApp",
      detail: links.phoneDisplay,
      icon: <WhatsAppIcon className="size-4" />,
      external: true,
    },
    {
      href: links.telegram,
      label: "Telegram",
      detail: links.phoneDisplay,
      icon: <TelegramIcon className="size-4" />,
      external: true,
    },
    {
      href: links.linkedin,
      label: "LinkedIn",
      detail: linkedinHandle,
      icon: <LinkedInIcon size={14} />,
      external: true,
    },
  ];
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative z-10 overflow-hidden section-pad"
    >
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 eyebrow" data-reveal>
              <span className="mono-num">{index}</span>
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              {sectionCopy.contact.eyebrow}
            </p>
            <h2
              id="contact-title"
              data-reveal
              className="mt-5 font-display text-[clamp(2.75rem,1.6rem+4.4vw,5.25rem)] leading-[0.98] tracking-[-0.03em]"
            >
              {sectionCopy.contact.title}
            </h2>

            {hasSecondaryPhoto ? (
              <figure data-reveal className="mt-10 flex items-center gap-5">
                <span className="photo-frame relative block size-24 shrink-0 overflow-hidden rounded-full border border-gold/60 p-1 sm:size-28">
                  <span className="relative block size-full overflow-hidden rounded-full">
                    <Photo
                      {...secondaryPhoto}
                      sizes="112px"
                      className="h-full w-full"
                      objectPosition="50% 35%"
                    />
                    <span className="photo-vignette" aria-hidden="true" />
                    <span className="photo-grain" aria-hidden="true" />
                  </span>
                </span>
                <figcaption className="text-[0.975rem] leading-relaxed text-muted">
                  {identity.openTo}.
                  <span className="mt-1.5 block font-mono text-[0.75rem] leading-relaxed text-gold-text">
                    {identity.timezoneNote}
                  </span>
                </figcaption>
              </figure>
            ) : (
              <p data-reveal className="mt-8 text-muted">
                {identity.openTo}.
                <span className="mt-1.5 block font-mono text-[0.75rem] text-gold-text">
                  {identity.timezoneNote}
                </span>
              </p>
            )}

            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={links.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="calendly-click"
                  className="btn btn-primary"
                >
                  Book a 30-min call <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only"> (opens Calendly in a new tab)</span>
                </a>
              </Magnetic>
              <CopyEmailButton />
            </div>
            <p data-reveal className="mt-4 text-sm text-muted">
              Or email{" "}
              <a href={`mailto:${links.email}`} className="link-sweep font-medium text-text">
                {links.email}
              </a>
            </p>

            <ul
              data-reveal
              className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
              aria-label="Other ways to reach me"
            >
              {channels.map(({ href, label, detail, icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card card-hairline group flex items-center gap-3 px-4 py-3.5 transition-colors hover:border-line-strong"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-gold-text">
                      {icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{label}</span>
                      <span className="block truncate font-mono text-[0.6875rem] text-muted">
                        {detail}
                      </span>
                    </span>
                    {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[0.6875rem] text-muted">{links.phoneNote}</p>
          </div>

          <div className="lg:col-span-7 lg:pt-24" data-reveal>
            {formspreeEndpoint ? (
              <ContactForm />
            ) : (
              <div className="card p-8">
                <p className="font-display text-2xl">{sectionCopy.contact.noFormNote}</p>
                <CopyEmailButton className="mt-6" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
