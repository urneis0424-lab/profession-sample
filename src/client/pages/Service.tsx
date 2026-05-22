import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

const services = [
  {
    num: "01",
    en: "Tax Advisory",
    ja: "税理士顧問（税務＆会計）",
    desc: "月次もしくは隔月で訪問し、試算表をもとに経営状況の確認・アドバイスを行います。節税対策や経営課題についても随時ご相談いただけます。",
    items: ["月次訪問・巡回監査", "試算表の作成・説明", "経営アドバイス", "税務相談（随時）"],
  },
  {
    num: "02",
    en: "Tax Return",
    ja: "決算・年末調整・確定申告",
    desc: "法人税・消費税・所得税の申告書を正確に作成します。年末調整や確定申告も丁寧に対応いたします。",
    items: ["法人税・消費税申告", "所得税確定申告", "年末調整", "償却資産税申告"],
  },
  {
    num: "03",
    en: "Tax Saving",
    ja: "節税対策",
    desc: "合法的な節税プランニングをご提案します。決算前に利益を把握し、最適な節税スキームを検討します。",
    items: ["決算前節税対策", "役員報酬設計", "退職金・保険活用", "設備投資の税務"],
  },
  {
    num: "04",
    en: "Tax Audit",
    ja: "税務調査対策",
    desc: "税務調査の事前準備から立会まで対応します。調査官とのやり取りも全面サポートいたします。",
    items: ["事前準備・書類整備", "税務調査立会", "修正申告サポート", "調査後のフォロー"],
  },
  {
    num: "05",
    en: "Startup",
    ja: "開業・会社設立支援",
    desc: "個人事業の開業から法人設立まで、ワンストップでサポートします。起業後の経営も継続してご支援します。",
    items: ["法人設立手続き", "定款作成サポート", "開業届・各種届出", "起業後の経営支援"],
  },
  {
    num: "06",
    en: "Inheritance",
    ja: "相続",
    desc: "相続税申告から相続対策まで、専門的な知識でサポートします。円満な相続を実現するためのプランニングを行います。",
    items: ["相続税申告", "遺産分割サポート", "生前贈与対策", "事業承継"],
  },
  {
    num: "07",
    en: "Bookkeeping",
    ja: "経理・記帳アウトソーシング",
    desc: "経理担当者がいない中小企業様の記帳を代行します。給与計算・社会保険手続きもお任せください。",
    items: ["記帳代行", "給与計算", "請求書発行", "資金繰り管理"],
  },
  {
    num: "08",
    en: "IT Solution",
    ja: "バックオフィスIT化・効率化",
    desc: "クラウド会計の導入から業務フロー改善まで、DXを推進します。freee・弥生・マネーフォワードなど各種クラウド対応。",
    items: ["クラウド会計導入", "請求書電子化", "業務フロー改善", "IT導入補助金申請"],
  },
];

const steps = [
  { num: "01", label: "お問合せ" },
  { num: "02", label: "ヒアリング" },
  { num: "03", label: "お見積り" },
  { num: "04", label: "ご契約" },
  { num: "05", label: "サービス開始" },
];

export default function Service() {
  return (
    <>
      <PageHeader
        en="SERVICES"
        ja="サービスについて"
        desc="ムズカシイを、シンプル丁寧に。複雑な税務・会計をわかりやすくサポートします。"
      />

      {/* Flow */}
      <section className="py-20 px-6 lg:px-12 bg-[#f5f4f0]">
        <div className="max-w-5xl mx-auto">
          <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-8">HOW TO START</p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-0">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border border-stone-300 flex items-center justify-center">
                    <span className="font-serif text-xs text-stone-400">{s.num}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 tracking-wider">{s.label}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden sm:block w-12 h-px bg-stone-300 mx-2 mt-[-16px]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((s) => (
            <div
              key={s.num}
              className="grid lg:grid-cols-12 gap-8 border-t border-gray-100 pt-12"
            >
              <div className="lg:col-span-1">
                <p className="font-serif text-4xl font-light text-stone-200">{s.num}</p>
              </div>
              <div className="lg:col-span-5">
                <p className="font-serif text-xs tracking-[0.3em] text-stone-400 mb-3">{s.en}</p>
                <h2 className="text-xl font-medium text-gray-900 tracking-wider mb-4">{s.ja}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-xs tracking-[0.2em] text-stone-400 mb-4">含まれる内容</p>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="w-1 h-1 bg-stone-400 rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-stone-900 text-white text-center px-6">
        <p className="font-serif text-xs tracking-[0.4em] text-white/30 mb-6">CONTACT</p>
        <h2 className="font-serif text-3xl lg:text-4xl font-light mb-6">
          まずはご相談ください
        </h2>
        <p className="text-sm text-white/50 mb-10">初回相談は無料です。お気軽にお問合せください。</p>
        <Link
          to="/contact"
          className="inline-block text-xs tracking-[0.3em] px-12 py-4 border border-white/30 hover:bg-white hover:text-gray-900 transition-all"
        >
          お問合せはこちら
        </Link>
      </section>
    </>
  );
}
