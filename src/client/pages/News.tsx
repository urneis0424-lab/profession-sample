import PageHeader from "../components/PageHeader";

const articles = [
  {
    date: "2025.04.01",
    category: "お知らせ",
    title: "2025年度の顧問料改定のご案内",
    excerpt: "平素よりご愛顧いただき誠にありがとうございます。2025年4月より一部サービスの料金を改定いたします。",
  },
  {
    date: "2025.03.15",
    category: "コラム",
    title: "インボイス制度の実務対応ポイントまとめ",
    excerpt: "2023年10月から開始されたインボイス制度。実務上のポイントを改めて整理し、よくある疑問にお答えします。",
  },
  {
    date: "2025.02.28",
    category: "コラム",
    title: "中小企業のDX推進と税務処理の最適化",
    excerpt: "クラウド会計の活用により、経理業務を効率化しながら税務リスクを低減する方法をご紹介します。",
  },
  {
    date: "2025.01.10",
    category: "お知らせ",
    title: "年始の営業開始日のお知らせ",
    excerpt: "2025年の営業は1月6日（月）より開始いたします。本年もどうぞよろしくお願いいたします。",
  },
  {
    date: "2024.12.20",
    category: "コラム",
    title: "年末調整の手続きと注意点",
    excerpt: "年末調整の時期になりました。従業員のいる事業者様に向けて、手続きの流れと注意点をまとめました。",
  },
  {
    date: "2024.11.15",
    category: "コラム",
    title: "相続税の基礎控除と申告要否の判断",
    excerpt: "相続が発生した際に必ず確認すべき基礎控除の計算方法と、申告が必要かどうかの判断基準を解説します。",
  },
];

const categories = ["すべて", "お知らせ", "コラム"];

export default function News() {
  return (
    <>
      <PageHeader en="NEWS" ja="お知らせ" />

      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Category filter */}
          <div className="flex gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                className="text-xs tracking-[0.15em] px-5 py-2 border border-gray-300 text-gray-600 hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-all first:bg-gray-800 first:text-white first:border-gray-800"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles */}
          <div className="space-y-0 divide-y divide-gray-100">
            {articles.map((a, i) => (
              <article key={i} className="py-8 group cursor-pointer">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex items-center gap-4 shrink-0">
                    <time className="font-serif text-xs text-gray-400 tracking-wider">{a.date}</time>
                    <span className="text-[10px] tracking-[0.15em] border border-gray-300 px-3 py-1 text-gray-500">
                      {a.category}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-sm font-medium text-gray-800 group-hover:text-gray-500 transition-colors tracking-wide mb-2">
                      {a.title}
                    </h2>
                    <p className="text-xs text-gray-400 leading-relaxed">{a.excerpt}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
