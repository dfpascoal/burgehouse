import { siteConfig } from "@/data/site";
import { Wordmark } from "@/components/ui/Wordmark";
import { ArrowRightIcon, ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";

export function Footer() {
  const { address, hours, contact, social } = siteConfig;

  return (
    <footer id="contato" className="scroll-mt-20 border-t border-ink-800 bg-ink-900">
      <div className="mx-auto grid max-w-350 gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10 lg:py-20">
        <div>
          <Wordmark className="text-[2.4rem]!" />
          <p className="mt-3 max-w-xs text-sm text-ink-400">{siteConfig.description}</p>
          <a
            href={social.instagram}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink-300 hover:text-cream"
          >
            <InstagramIcon />
            @burgerhouse
          </a>
        </div>

        <div>
          <h2 className="eyebrow flex items-center gap-2 text-ink-400">
            <MapPinIcon size={15} /> Onde estamos
          </h2>
          <address className="mt-4 text-base text-cream not-italic">
            {address.street}
            <br />
            <span className="text-ink-300">{address.district}</span>
          </address>
          <a
            href={address.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brasa-500 hover:text-brasa-400"
          >
            Abrir no mapa <ArrowRightIcon size={15} />
          </a>
        </div>

        <div>
          <h2 className="eyebrow flex items-center gap-2 text-ink-400">
            <ClockIcon size={15} /> Horários
          </h2>
          <dl className="mt-4 space-y-2 text-base">
            {hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-ink-800 pb-2">
                <dt className="text-ink-300">{h.days}</dt>
                <dd className="text-cream tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-sm text-ink-400">Segunda fechado.</p>
        </div>

        <div>
          <h2 className="eyebrow flex items-center gap-2 text-ink-400">
            <PhoneIcon size={15} /> Pedidos
          </h2>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-between gap-3 rounded-sm bg-brasa-500 px-4 py-3 text-base font-semibold text-ink-950 transition-colors hover:bg-brasa-400"
          >
            Pedir pelo WhatsApp <ArrowRightIcon size={16} />
          </a>
          <a href={contact.phoneHref} className="mt-3 block text-base text-cream tabular-nums hover:text-brasa-400">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="mt-1 block text-sm text-ink-400 hover:text-cream">
            {contact.email}
          </a>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <p className="mx-auto max-w-350 px-5 py-6 text-xs text-ink-400 lg:px-10">
          © {new Date().getFullYear()} Burger House · Hambúrguer de grelha em {address.district}
        </p>
      </div>
    </footer>
  );
}
