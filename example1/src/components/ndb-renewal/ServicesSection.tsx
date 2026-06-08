import { SERVICES } from "@/lib/ndb-renewal-data";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* heading */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-600 font-semibold mb-3">
            Service
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            サービスメニュー
          </h2>
          <p className="text-sm text-gray-400 max-w-sm mx-auto leading-relaxed">
            情報システムのライフサイクルをすべてのフェーズで支えます
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              className="group relative flex flex-col items-center text-center border border-gray-100 rounded-3xl px-8 py-10 hover:border-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute top-0 inset-x-12 h-0.5 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-6xl font-black text-gray-50 leading-none mb-6 select-none">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-base font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
