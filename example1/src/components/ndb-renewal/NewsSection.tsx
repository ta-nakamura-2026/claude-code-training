import { NEWS } from "@/lib/ndb-renewal-data";

export default function NewsSection() {
  return (
    <section id="news" className="bg-gray-50 py-28 px-6">
      <div className="max-w-3xl mx-auto">
        {/* heading */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.4em] text-blue-600 font-semibold mb-3">
            News
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">お知らせ</h2>
        </div>

        <ul className="space-y-3 mb-8">
          {NEWS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 bg-white rounded-2xl px-6 py-5 hover:shadow-lg border border-transparent hover:border-blue-100 transition-all duration-200"
              >
                <time className="text-xs text-gray-600 shrink-0 tabular-nums">{item.date}</time>
                <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full shrink-0 border border-blue-100">
                  {item.category}
                </span>
                <span className="text-sm text-gray-700 group-hover:text-blue-700 transition-colors flex-1">
                  {item.title}
                </span>
                <span className="text-gray-300 group-hover:text-blue-500 transition-colors shrink-0 hidden sm:block" aria-hidden>
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="text-center">
          <a
            href="https://ndbnet.co.jp/news.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="お知らせをすべて見る"
            className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            すべて見る <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
