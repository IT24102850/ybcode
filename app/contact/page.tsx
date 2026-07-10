import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Parallax",
  description: "Start a project with Parallax.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="pt-40 pb-24 max-w-content mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="eyebrow text-signal mb-4">Contact</p>
            <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.05] mb-6">
              Tell us what you&apos;re building.
            </h1>
            <p className="text-ink/60 leading-relaxed max-w-sm">
              Send a short brief and we&apos;ll reply within two business days
              with next steps, or a straight answer if we&apos;re not the
              right fit.
            </p>

            <div className="mt-12 space-y-1 eyebrow text-ink/50">
              <p>hello@parallax.dev</p>
              <p>Portland, Oregon</p>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="eyebrow text-ink/50 block mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="w-full border-b border-ink/20 bg-transparent py-3 focus:outline-none focus:border-signal transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="eyebrow text-ink/50 block mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="w-full border-b border-ink/20 bg-transparent py-3 focus:outline-none focus:border-signal transition-colors"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="company" className="eyebrow text-ink/50 block mb-2">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="w-full border-b border-ink/20 bg-transparent py-3 focus:outline-none focus:border-signal transition-colors"
                  placeholder="Company name"
                />
              </div>
              <div>
                <label htmlFor="message" className="eyebrow text-ink/50 block mb-2">
                  Project brief
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full border-b border-ink/20 bg-transparent py-3 focus:outline-none focus:border-signal transition-colors resize-none"
                  placeholder="What are you trying to build?"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-ink text-paper eyebrow px-8 py-4 hover:bg-signal transition-colors"
              >
                Send brief
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
