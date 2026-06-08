import { RECRUIT } from "@/lib/ndb-renewal-data";

export default function RecruitSection() {
  return (
    <section id="recruit" className="bg-white py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* heading */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-600 font-semibold mb-3">
            Recruit
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {RECRUIT.heading}
          </h2>
          <p className="text-sm md:text-base text-gray-600 max-w-xl mx-auto leading-loose">
            {RECRUIT.description}
          </p>
        </div>

        {/* benefit cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {[
            { title: "完全週休2日制", desc: "ワークライフバランスを重視した職場環境", icon: "🗓️" },
            { title: "奨学金代理返還", desc: "2023年10月より導入。学びへの投資を応援", icon: "🎓" },
            { title: "新卒・中途 積極採用", desc: "未経験からプロフェッショナルへの成長を支援", icon: "🚀" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center gap-3 bg-blue-50 rounded-3xl px-6 py-8 border border-blue-100"
            >
              <span className="text-3xl" aria-hidden="true">{item.icon}</span>
              <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* checklist + CTA */}
        <div className="flex flex-col items-center gap-6">
          <ul className="flex flex-col sm:flex-row gap-3">
            {RECRUIT.items.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={RECRUIT.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-10 py-4 rounded-full text-sm hover:bg-blue-700 transition-colors"
          >
            {RECRUIT.ctaLabel} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
