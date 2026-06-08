import { HERO } from "@/lib/ndb-renewal-data";

export default function HeroSection() {
  return (
    <section className="relative bg-[#071830] text-white overflow-hidden min-h-[92vh] flex flex-col justify-center items-center">
      {/* dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-blue-600 opacity-[0.12] blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-4xl mx-auto px-6 py-32 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-blue-400 mb-6 font-medium">
          Nippon Day Break Co., Ltd. — Since 1976
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.15] mb-6">
          {HERO.tagline}
        </h1>
        <div className="w-12 h-0.5 bg-blue-500 mx-auto mb-6" />
        <p className="text-base md:text-lg text-blue-200/70 italic mb-4 font-light">
          {HERO.subTagline}
        </p>
        <p className="text-sm md:text-base text-slate-300/80 max-w-lg mx-auto mb-12 leading-loose">
          {HERO.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={HERO.ctaHref}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-8 py-4 rounded-full text-sm hover:bg-blue-500 transition-colors"
          >
            {HERO.ctaLabel} <span aria-hidden>→</span>
          </a>
          <a
            href="https://ndbnet.co.jp/company.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-white/20 text-white/70 font-medium px-8 py-4 rounded-full text-sm hover:border-white/50 hover:text-white transition-colors"
          >
            会社概要
          </a>
        </div>
      </div>

      {/* stats strip */}
      <div className="relative w-full border-t border-white/10 bg-white/[0.04]">
        <div className="max-w-4xl mx-auto px-6 py-1 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10">
          {[
            { num: "1976", label: "年創業" },
            { num: "50+", label: "年の実績" },
            { num: "218", label: "名在籍" },
            { num: "3", label: "国際認証" },
          ].map((s) => (
            <div key={s.num} className="bg-[#071830] px-4 py-5 text-center">
              <p className="text-xl md:text-2xl font-bold text-white">{s.num}</p>
              <p className="text-[11px] text-blue-300 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
