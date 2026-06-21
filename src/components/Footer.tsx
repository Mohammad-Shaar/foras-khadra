import { useTranslation } from "react-i18next";
import { Mail } from "lucide-react";
import logo from "@/assets/logo.png";

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-4 inline-block border-b-2 border-brand-orange pb-1 text-base font-bold text-white sm:text-lg">
        {title}
      </h3>
      <ul className="space-y-2 text-sm text-white/90">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition-colors hover:text-brand-orange">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.                                                                085 2.5-6.315 6.142-6.315 1.745 0 3.245.13 3.681.188v4.268h-2.525c-1.982 0-2.367.942-2.367 2.324v1.115h4.726l-.615 3.667h-4.111v7.98h-4.932z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-6 text-white">
      <div aria-hidden className="relative h-40 w-full sm:h-56 lg:h-72">
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M0,220 C220,160 420,260 720,210 C1000,165 1220,250 1440,200 L1440,320 L0,320 Z"
            className="fill-brand-green"
          />
        </svg>
      </div>

      <div className="bg-brand-green">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            <div className="col-span-2 flex items-start sm:col-span-3 lg:col-span-1">
              <img src={logo} alt="Foras Khadra" className="h-24 w-auto" />
            </div>

            <FooterColumn
              title={t("footer.browseOpportunities")}
              links={[
                t("footer.allOpportunities"),
                t("footer.competitions"),
                t("footer.conferences"),
                t("footer.volunteering"),
              ]}
            />
            <FooterColumn
              title={t("footer.browseJobs")}
              links={[
                t("footer.jobs"),
                t("footer.scholarships"),
                t("footer.fellowships"),
                t("footer.internships"),
              ]}
            />
            <FooterColumn
              title={t("footer.additionalLinks")}
              links={[
                t("footer.articles"),
                t("footer.about"),
                t("footer.contact"),
              ]}
            />
            <FooterColumn
              title={t("footer.ourPolicies")}
              links={[
                t("footer.privacy"),
                t("footer.usage"),
                t("footer.terms"),
              ]}
            />

            <div className="col-span-2 flex flex-col items-start gap-3 sm:col-span-3 lg:col-span-1 lg:items-end lg:text-right">
              <h2 className="text-4xl font-bold leading-tight text-white">
                {t("footer.brandTitle")}
              </h2>
              <p className="text-base text-white/90">
                {t("footer.brandSubtitle")}
              </p>
              <div className="mt-2 flex items-center gap-3">
                {[{ Icon: Mail, label: "Email" }].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-brand-green"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
                <a
                  href="#"
                  aria-label="facebook"
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-brand-green"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  aria-label="instagram"
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-brand-green"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/20 pt-5 text-center text-sm text-white/90">
            {t("footer.rights", { year })}
          </div>
        </div>
      </div>
    </footer>
  );
}
