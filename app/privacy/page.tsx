import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — YBCode",
  description: "How YBCode collects, uses and protects your personal information.",
};

const sections = [
  {
    title: "Who we are",
    body: [
      "YBCode is a software engineering studio based in Colombo, Sri Lanka. We design and build websites, web applications, cloud infrastructure and applied AI systems for clients in Sri Lanka and abroad.",
      "This policy explains what personal information we collect when you visit this website, contact us, or respond to one of our ads on Facebook, Instagram or WhatsApp, and how we use it.",
    ],
  },
  {
    title: "Information we collect",
    body: [
      "Information you give us: your name, email address, phone or WhatsApp number, company name, business type, and any project details you share with us through our contact form, a Facebook or Instagram lead form, WhatsApp, Messenger or email.",
      "Information collected automatically: basic technical data such as browser type, device, pages visited and approximate location, collected by our hosting provider and analytics tools to keep the site working and understand how it is used.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "To reply to your enquiry, prepare quotes, design previews and proposals, and deliver the services you ask for.",
      "To follow up about your project by email, phone, WhatsApp or Messenger. You can ask us to stop at any time.",
      "To improve our website, services and advertising.",
      "We do not sell your personal information, and we do not share it with third parties for their own marketing.",
    ],
  },
  {
    title: "Sharing your information",
    body: [
      "We share information only with service providers that help us run our business, such as website hosting (Vercel), email, Meta (Facebook, Instagram, WhatsApp) and payment providers, and only as needed to provide our services. We may also disclose information if required by law.",
    ],
  },
  {
    title: "Data retention and security",
    body: [
      "We keep enquiry and project information only as long as needed for the purposes above or as required by law, then delete it. We use reasonable technical and organisational measures to protect your information, but no method of transmission or storage is completely secure.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you. Depending on where you live (for example California in the United States, or the European Union), you may have additional rights under local law. We will respond to requests within 30 days.",
    ],
  },
  {
    title: "Children",
    body: [
      "Our services are for businesses and are not directed to children under 16. We do not knowingly collect personal information from children.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be available on this page, with the date it was last updated.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="pt-40 pb-24 max-w-content mx-auto px-6 md:px-10">
        <div className="max-w-3xl">
          <p className="eyebrow text-signal mb-4">Legal</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.05] mb-6">
            Privacy Policy
          </h1>
          <p className="text-ink/60 leading-relaxed mb-16">Last updated: December 2, 2026</p>

          <div className="space-y-12">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="font-display font-bold text-2xl tracking-tight mb-4">{s.title}</h2>
                <div className="space-y-4">
                  {s.body.map((p, i) => (
                    <p key={i} className="text-ink/70 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <section>
              <h2 className="font-display font-bold text-2xl tracking-tight mb-4">Contact us</h2>
              <p className="text-ink/70 leading-relaxed">
                For any privacy question or request, email{" "}
                <a href="mailto:ybcodetalk@gmail.com" className="text-signal hover:underline">
                  ybcodetalk@gmail.com
                </a>{" "}
                or message us on WhatsApp at{" "}
                <a
                  href="https://wa.me/94781814584"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal hover:underline"
                >
                  +94 78 181 4584
                </a>
                .
              </p>
              <p className="text-ink/70 leading-relaxed mt-4">YBCode, Colombo, Sri Lanka</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
