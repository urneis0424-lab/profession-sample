import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

const services = [
  { en: "Tax Advisory", ja: "税理士顧問", desc: "月次訪問・記帳指導・税務相談" },
  { en: "Tax Return", ja: "決算・申告", desc: "法人税・所得税・消費税申告" },
  { en: "Tax Saving", ja: "節税対策", desc: "合法的な節税プランニング" },
  { en: "Tax Audit", ja: "税務調査対策", desc: "税務調査の立会・対応サポート" },
  { en: "Startup", ja: "開業・会社設立", desc: "起業から法人設立まで一貫支援" },
  { en: "Inheritance", ja: "相続", desc: "相続税申告・相続対策" },
  { en: "Bookkeeping", ja: "経理アウトソーシング", desc: "記帳代行・給与計算" },
  { en: "IT Solution", ja: "バックオフィスIT化", desc: "クラウド会計・業務効率化" },
];

const voices = [
  {
    industry: "飲食業",
    company: "都内レストラン経営 / 30代",
    text: "毎月の試算表をわかりやすく説明してくれるので、経営の数字が身近になりました。",
  },
  {
    industry: "IT・Web",
    company: "フリーランスエンジニア / 40代",
    text: "確定申告だけでなく節税対策まで提案してもらい、税金の負担が大幅に減りました。",
  },
  {
    industry: "不動産",
    company: "不動産投資家 / 50代",
    text: "相続の複雑な手続きも丁寧に対応いただき、家族全員安心できました。",
  },
];

const news = [
  { date: "2025.04.01", category: "お知らせ", title: "2025年度の顧問料改定のご案内" },
  { date: "2025.03.15", category: "コラム", title: "インボイス制度の実務対応ポイントまとめ" },
  { date: "2025.02.28", category: "コラム", title: "中小企業のDX推進と税務処理の最適化" },
  { date: "2025.01.10", category: "お知らせ", title: "年始の営業開始日のお知らせ" },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.transform = `translateY(${y * 0.4}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative h-screen overflow-hidden">
        {/* BG */}
        <div ref={heroRef} className="absolute inset-0 will-change-transform">
          <img
            src="/hero.png"
            alt="金沢の夜景"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/55" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-6 lg:px-24">
          <div className="max-w-3xl">
            <p className="font-serif text-xs text-white/50 tracking-[0.4em] mb-8 uppercase">
              Always Right For You
            </p>
            <h1 className="font-serif text-white leading-tight">
              <span className="block text-4xl sm:text-5xl lg:text-7xl font-light tracking-wide mb-2">
                私は、これくらいの
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-7xl font-light tracking-wide">
                距離感がちょうどいい。
              </span>
            </h1>
            <p className="mt-8 text-white/60 text-sm leading-relaxed tracking-wider max-w-lg">
              クライアントの想いを理解し、共に歩む税理士事務所。<br />
              安心して、経営に集中してください。
            </p>
            <div className="flex gap-4 mt-12">
              <Link
                to="/contact"
                className="text-xs tracking-[0.2em] px-8 py-3.5 bg-white text-gray-900 hover:bg-white/90 transition-colors"
              >
                お問合せ
              </Link>
              <Link
                to="/service"
                className="text-xs tracking-[0.2em] px-8 py-3.5 border border-white/40 text-white hover:bg-white/10 transition-colors"
              >
                サービス一覧
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-12 flex flex-col items-center gap-2">
          <span className="text-[10px] text-white/30 tracking-[0.3em] rotate-90 mb-4">SCROLL</span>
          <div className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ─── About ─── */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-6">ABOUT</p>
              <h2 className="font-serif text-3xl lg:text-5xl font-light leading-snug text-gray-900 mb-8">
                安心して、<br />経営に集中してください。
              </h2>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  単純に税務をこなすだけではなく、クライアントの事業をすぐ近くでサポートし、
                  ともに課題を解決していくことが私たちの使命です。
                </p>
                <p>
                  金沢で生まれ育った代表は、北陸の中小企業経営者が
                  日々どのような思いで事業に向き合っているかを肌で感じてきました。
                  その経験から、数字だけでなく「想い」を理解することを大切にしています。
                </p>
                <p>
                  クラウド会計やAI技術を積極的に取り入れ、経営者が本業に集中できる
                  体制づくりを全力でサポートします。
                </p>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 mt-10 text-xs tracking-[0.2em] text-gray-900 border-b border-gray-300 pb-1 hover:border-gray-900 transition-colors"
              >
                View More
                <span className="text-[10px]">→</span>
              </Link>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src="/portrait.png"
                  alt="代表税理士"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative box */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-stone-200" />
            </div>
          </div>

          {/* 3 Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24">
            {[
              {
                num: "01",
                title: "想いを理解する",
                desc: "クライアントの心情や希望を最優先事項として対応します。数字の裏にある背景を大切にします。",
              },
              {
                num: "02",
                title: "新技術の活用",
                desc: "法改正やクラウドシステム、AI技術などを積極的に活用し、常に最適なサービスを提供します。",
              },
              {
                num: "03",
                title: "仕組を整備",
                desc: "経営者が本業に集中できる体制を構築。バックオフィスの効率化を全面サポートします。",
              },
            ].map((f) => (
              <div key={f.num} className="border-t border-gray-200 pt-8">
                <p className="font-serif text-4xl font-light text-stone-200 mb-4">{f.num}</p>
                <h3 className="text-sm font-medium tracking-wider text-gray-900 mb-3">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section className="py-32 bg-[#f5f4f0] relative">
        <div className="absolute inset-0 overflow-hidden">
          <img src="/desk.png" alt="" className="w-full h-full object-cover opacity-20" aria-hidden="true" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-4">SERVICES</p>
              <h2 className="font-serif text-3xl lg:text-5xl font-light text-gray-900">
                ムズカシイを、<br />シンプル丁寧に。
              </h2>
            </div>
            <Link
              to="/service"
              className="hidden sm:flex items-center gap-3 text-xs tracking-[0.2em] text-gray-600 border-b border-gray-300 pb-1 hover:text-gray-900 hover:border-gray-900 transition-colors"
            >
              View All Services <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
            {services.map((s) => (
              <Link
                key={s.en}
                to="/service"
                className="bg-white p-8 group hover:bg-stone-800 transition-colors duration-300"
              >
                <p className="font-serif text-xs tracking-[0.2em] text-stone-300 group-hover:text-stone-500 mb-4 transition-colors">
                  {s.en}
                </p>
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-white mb-3 transition-colors tracking-wider">
                  {s.ja}
                </h3>
                <p className="text-xs text-gray-400 group-hover:text-stone-400 leading-relaxed transition-colors">
                  {s.desc}
                </p>
                <div className="mt-6 text-xs text-stone-300 group-hover:text-stone-500 transition-colors">
                  →
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Link
              to="/service"
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] text-gray-600 border-b border-gray-300 pb-1"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Voices ─── */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-4">VOICE OF CLIENTS</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-light text-gray-900">
              クライアントの声
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {voices.map((v, i) => (
              <div key={i} className="border border-gray-100 p-8 hover:shadow-md transition-shadow">
                <p className="text-xs tracking-[0.2em] text-stone-400 mb-6 font-serif">{v.industry}</p>
                <blockquote className="text-sm text-gray-700 leading-relaxed mb-6">
                  「{v.text}」
                </blockquote>
                <p className="text-xs text-gray-400">{v.company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Price CTA ─── */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-serif text-xs tracking-[0.4em] text-white/40 mb-6">PRICE</p>
          <h2 className="font-serif text-3xl lg:text-5xl font-light mb-6">
            透明性のある料金体系
          </h2>
          <p className="text-sm text-white/60 mb-10 leading-relaxed">
            明確な料金設定で、安心してご依頼いただけます。<br />
            まずはお気軽にご相談ください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/price"
              className="text-xs tracking-[0.2em] px-10 py-4 border border-white/30 hover:bg-white hover:text-gray-900 transition-all"
            >
              料金表を見る
            </Link>
            <Link
              to="/contact"
              className="text-xs tracking-[0.2em] px-10 py-4 bg-white text-gray-900 hover:bg-white/90 transition-colors"
            >
              無料相談を申込む
            </Link>
          </div>
        </div>
      </section>

      {/* ─── News ─── */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-4">NEWS</p>
              <h2 className="font-serif text-3xl lg:text-4xl font-light text-gray-900">お知らせ</h2>
            </div>
            <Link
              to="/news"
              className="hidden sm:flex items-center gap-3 text-xs tracking-[0.2em] text-gray-600 border-b border-gray-300 pb-1 hover:text-gray-900 hover:border-gray-900 transition-colors"
            >
              View All →
            </Link>
          </div>

          <div className="divide-y divide-gray-100">
            {news.map((n, i) => (
              <Link
                key={i}
                to="/news"
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6 group hover:opacity-70 transition-opacity"
              >
                <span className="font-serif text-xs text-gray-400 tracking-wider shrink-0">{n.date}</span>
                <span className="text-[10px] tracking-[0.15em] border border-gray-300 px-3 py-1 text-gray-500 shrink-0">
                  {n.category}
                </span>
                <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors tracking-wide">
                  {n.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact Banner ─── */}
      <section className="relative py-40 overflow-hidden">
        <img
          src="/higashi.png"
          alt="東茶屋街"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/65" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white">
          <p className="font-serif text-xs tracking-[0.5em] text-white/40 mb-8">CONTACT US</p>
          <h2 className="font-serif text-4xl lg:text-6xl font-light mb-6">
            まず、お話しましょう。
          </h2>
          <p className="text-sm text-white/60 mb-12 leading-loose">
            ご相談は無料です。どんな小さなことでもお気軽にご連絡ください。
          </p>
          <Link
            to="/contact"
            className="inline-block text-xs tracking-[0.3em] px-12 py-4 bg-white text-gray-900 hover:bg-white/90 transition-colors"
          >
            お問合せはこちら
          </Link>
        </div>
      </section>
    </>
  );
}
