import { CONTACT } from "@/lib/ndb-renewal-data";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-white py-28 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-blue-600 font-semibold mb-4">
          Contact
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {CONTACT.heading}
        </h2>
        <div className="w-10 h-0.5 bg-blue-500 mx-auto mb-6" />
        <p className="text-sm md:text-base text-gray-600 mb-12 leading-relaxed">
          {CONTACT.description}
        </p>
        <a
          href={CONTACT.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#071830] text-white font-semibold px-12 py-5 rounded-full text-base hover:bg-blue-900 transition-colors shadow-xl shadow-slate-200"
        >
          {CONTACT.ctaLabel}
          <span aria-hidden className="text-xl">→</span>
        </a>
        <p className="mt-8 text-xs text-slate-400">
          ※ このページは研修用モックです。実際のお問い合わせはNDB公式サイトをご利用ください。
        </p>
      </div>
    </section>
  );
}
