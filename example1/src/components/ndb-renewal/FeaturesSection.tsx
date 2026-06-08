const STATS = [
  { value: "50", unit: "年", label: "の開発・運用実績", sub: "1976年創業" },
  { value: "218", unit: "名", label: "のエンジニア在籍", sub: "2026年4月時点" },
  { value: "3", unit: "件", label: "の国際認証取得", sub: "ISO9001 / ISO27001 / Pマーク" },
  { value: "多", unit: "業種", label: "に対応", sub: "官公庁・金融・製造・流通" },
];

const INDUSTRIES = [
  { icon: "🏛️", label: "官公庁・団体", text: "道路状況集配信・介護保険・セキュア情報交換システム等" },
  { icon: "💰", label: "金融・保険・証券", text: "資金運用・損保業務・有価証券管理システム等" },
  { icon: "🏭", label: "製造・流通", text: "受注出荷・在庫管理・物流管理システム等" },
];

export default function FeaturesSection() {
  return (
    <section id="about" className="bg-[#071830] text-white py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* heading */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-400 font-semibold mb-3">
            About NDB
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">信頼の根拠</h2>
        </div>

        {/* stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden mb-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-[#071830] p-8 md:p-10 text-center hover:bg-white/5 transition-colors">
              <p className="text-4xl md:text-5xl font-black text-white leading-none">
                {stat.value}
                <span className="text-blue-400 text-2xl md:text-3xl ml-0.5">{stat.unit}</span>
              </p>
              <p className="text-sm text-slate-300 mt-3 mb-1">{stat.label}</p>
              <p className="text-xs text-slate-400">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* industry cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {INDUSTRIES.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center gap-3 bg-white/5 rounded-2xl p-6 border border-white/10"
            >
              <span className="text-3xl" aria-hidden="true">{item.icon}</span>
              <p className="text-sm font-semibold text-white">{item.label}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
