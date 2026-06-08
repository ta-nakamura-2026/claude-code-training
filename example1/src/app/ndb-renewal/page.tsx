import type { Metadata } from "next";
import HeroSection from "@/components/ndb-renewal/HeroSection";
import ServicesSection from "@/components/ndb-renewal/ServicesSection";
import FeaturesSection from "@/components/ndb-renewal/FeaturesSection";
import RecruitSection from "@/components/ndb-renewal/RecruitSection";
import NewsSection from "@/components/ndb-renewal/NewsSection";
import ContactSection from "@/components/ndb-renewal/ContactSection";

export const metadata: Metadata = {
  title: "日本デェイブレイク株式会社 | NDB",
  description:
    "お客様と共に、情報技術で未来を創る。1976年創業、官公庁・金融・製造など幅広い業種のシステム開発・運用を支えるSIer。",
};

export default function NdbRenewalPage() {
  return (
    <>
      {/* header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#071830]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-blue-400 font-black text-xl tracking-tight">NDB</span>
            <span className="hidden sm:block text-white/50 text-xs">日本デェイブレイク株式会社</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-xs text-white/50 uppercase tracking-widest">
            <a href="#services" className="hover:text-white transition-colors">Service</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#recruit" className="hover:text-white transition-colors">Recruit</a>
            <a href="#news" className="hover:text-white transition-colors">News</a>
          </nav>
          <a
            href="#contact"
            className="text-xs border border-white/20 text-white/70 px-4 py-2 rounded-full hover:border-white/50 hover:text-white transition-colors"
          >
            お問い合わせ
          </a>
        </div>
      </header>

      <main className="pt-16">
        <HeroSection />
        <ServicesSection />
        <FeaturesSection />
        <RecruitSection />
        <NewsSection />
        <ContactSection />
      </main>

      <footer className="relative bg-[#071830] text-white overflow-hidden">
        {/* dot grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-blue-600 opacity-[0.08] blur-[80px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-10 text-center">
          {/* brand */}
          <p className="text-xs uppercase tracking-[0.4em] text-blue-400 font-semibold mb-4">
            Nippon Day Break Co., Ltd.
          </p>
          <p className="text-4xl md:text-5xl font-black tracking-tight mb-8 text-white">NDB</p>

          {/* nav links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs text-white/40 uppercase tracking-widest mb-12">
            <a href="#services" className="hover:text-white transition-colors">Service</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#recruit" className="hover:text-white transition-colors">Recruit</a>
            <a href="#news" className="hover:text-white transition-colors">News</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            <a href="https://ndbnet.co.jp/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">公式サイト</a>
          </nav>

          {/* cert badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["ISO 9001", "ISO 27001", "プライバシーマーク"].map((cert) => (
              <span
                key={cert}
                className="text-[11px] border border-white/15 text-white/40 px-3 py-1 rounded-full"
              >
                {cert}
              </span>
            ))}
          </div>

          {/* divider */}
          <div className="w-full h-px bg-white/10 mb-6" />

          {/* copyright */}
          <p className="text-xs text-white/25">
            © 1976 Nippon Day Break Co., Ltd. &nbsp;—&nbsp; このページは研修用モックです
          </p>
        </div>
      </footer>
    </>
  );
}
