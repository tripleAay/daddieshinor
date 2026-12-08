import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Daddieshinor",
  description:
    "Learn how Daddieshinor collects, uses and protects your personal information.",
  alternates: {
    canonical: "https://www.daddieshinor.com/privacy",
  },
};

const sections = [
  {
    id: "information",
    title: "Information we collect",
    paragraphs: [
      "We collect information you voluntarily provide when subscribing to Daddieshinor Letters, contacting us or interacting with our publication. This may include your name, email address and correspondence.",
      "When you visit our website, certain technical information may also be collected, including your IP address, device type, browser, referral source and browsing activity.",
    ],
  },
  {
    id: "usage",
    title: "How we use information",
    paragraphs: [
      "We use personal information to deliver newsletters, respond to inquiries, improve our editorial experience, understand readership and maintain the security of our platform.",
      "Where applicable, we process information based on your consent, our legitimate interests or our legal obligations.",
      "We do not sell or rent your personal information.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and preferences",
    paragraphs: [
      "Our website may use cookies and similar technologies to remember preferences, support essential functionality and understand how readers interact with our content.",
      "You can manage or disable cookies through your browser settings. Where required, we will request your consent before using non-essential cookies.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-party services",
    paragraphs: [
      "We may work with third-party providers for website hosting, analytics, newsletter delivery and other essential services.",
      "Our articles may also contain external links or embedded media. These services operate under their own privacy policies, which we encourage you to review.",
      "Some providers may process information outside Nigeria. Where required, appropriate safeguards apply to international data transfers.",
    ],
  },
  {
    id: "retention",
    title: "Data retention and security",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected or to meet applicable legal obligations.",
      "We take reasonable technical and organisational measures to protect personal information against unauthorised access, loss or misuse. However, no online system can guarantee absolute security.",
    ],
  },
  {
    id: "rights",
    title: "Your privacy rights",
    paragraphs: [
      "Subject to applicable data protection laws, you may request access to, correction of or deletion of your personal information. You may also object to certain processing activities, request restrictions or withdraw your consent.",
      "You can unsubscribe from our newsletter at any time using the link provided in our emails.",
      "You may also lodge a complaint with the Nigeria Data Protection Commission or another applicable supervisory authority.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "We may revise this policy as our publication, services or legal obligations evolve. Any updates will be published on this page with a revised date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#171717] dark:bg-[#0B0B0B] dark:text-[#F2F2F2]">
      {/* Header */}
      <div className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.06] bg-[#F8F8F5]/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B0B0B]/95">
        <Header />
      </div>

      <div className="h-[var(--header-height,80px)]" />

      <main className="mx-auto max-w-[1120px] px-6 pb-24 pt-14 md:px-10 md:pt-24">

        {/* Page introduction */}
        <header className="border-b border-black/10 pb-12 dark:border-white/10 md:pb-16">

          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#c3bb61]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              Daddieshinor / Legal
            </span>
          </div>

          <h1 className="text-[44px] font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl md:text-[76px]">
            Privacy Policy<span className="text-[#c3bb61]">.</span>
          </h1>

          <p className="mt-6 max-w-[560px] text-[16px] leading-[1.8] text-neutral-600 dark:text-neutral-400 md:text-lg">
            Your privacy matters. Here is how we collect, use
            and protect your information when you engage with
            Daddieshinor.
          </p>

          <p className="mt-6 text-xs text-neutral-500 dark:text-neutral-500">
            Last updated: December 2026
          </p>
        </header>

        {/* Editorial layout */}
        <div className="grid items-start gap-12 pt-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20 lg:pt-16">

          {/* Desktop navigation */}
          <aside className="sticky top-[120px] hidden lg:block">
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
              On this page
            </p>

            <nav
              aria-label="Privacy policy sections"
              className="space-y-4 border-l border-black/10 pl-5 dark:border-white/10"
            >
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-[13px] leading-relaxed text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                >
                  {section.title}
                </a>
              ))}

              <a
                href="#contact"
                className="block text-[13px] text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
              >
                Contact
              </a>
            </nav>
          </aside>

          {/* Policy content */}
          <article className="max-w-[700px]">

            <p className="mb-12 text-[16px] leading-[1.85] text-neutral-600 dark:text-neutral-400">
              Daddieshinor is an independent digital publication.
              This policy explains how we handle personal information
              across our website, newsletters and editorial services.
            </p>

            <div className="space-y-12 md:space-y-14">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-[130px]"
                >
                  <div className="mb-5 flex items-baseline gap-4">

                    <span className="shrink-0 font-mono text-xs text-neutral-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-[23px] font-semibold leading-tight tracking-[-0.035em] md:text-[27px]">
                      {section.title}
                    </h2>

                  </div>

                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-[15px] leading-[1.9] text-neutral-600 dark:text-neutral-400 md:text-[16px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Contact */}
            <section
              id="contact"
              className="mt-16 scroll-mt-[130px] border-t border-black/10 pt-10 dark:border-white/10"
            >
              <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Get in touch
              </span>

              <h2 className="text-3xl font-semibold tracking-tight">
                Privacy enquiries.
              </h2>

              <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                For questions about this policy or requests
                concerning your personal information, contact
                our editorial team.
              </p>

              <a
                href="mailto:hello@daddieshinor.com"
                className="mt-6 inline-flex items-center gap-3 border-b border-[#c3bb61] pb-1 text-[15px] font-medium transition-opacity hover:opacity-60"
              >
                hello@daddieshinor.com
                <span aria-hidden="true">↗</span>
              </a>
            </section>

            {/* End mark */}
            <div className="mt-16 flex items-center gap-3">
              <span className="h-2 w-2 bg-[#c3bb61]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Daddieshinor
              </span>
            </div>

          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}