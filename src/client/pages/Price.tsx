import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "スタートプラン",
    en: "START",
    target: "年商1,000万円未満の法人・個人事業主",
    monthly: "22,000",
    items: [
      "月次試算表作成",
      "年1回の訪問",
      "メール・電話相談（月2回）",
      "決算申告（別途）",
    ],
    recommended: false,
  },
  {
    name: "スタンダードプラン",
    en: "STANDARD",
    target: "年商1,000万〜5,000万円の法人",
    monthly: "44,000",
    items: [
      "月次試算表作成",
      "隔月訪問（年6回）",
      "メール・電話相談（無制限）",
      "決算申告（別途）",
      "節税提案",
    ],
    recommended: true,
  },
  {
    name: "プレミアムプラン",
    en: "PREMIUM",
    target: "年商5,000万円以上の法人",
    monthly: "88,000",
    items: [
      "月次試算表作成",
      "毎月訪問（年12回）",
      "メール・電話相談（無制限）",
      "決算申告（込）",
      "節税提案",
      "経営コンサルティング",
    ],
    recommended: false,
  },
];

const additional = [
  { service: "決算・法人税申告", price: "月額顧問料 × 4〜6ヶ月相当" },
  { service: "記帳代行（月次）", price: "11,000円〜" },
  { service: "給与計算（月次）", price: "5,500円〜（1名あたり 1,100円）" },
  { service: "年末調整", price: "22,000円〜" },
  { service: "確定申告（個人）", price: "55,000円〜" },
  { service: "相続税申告", price: "遺産総額の0.5%〜" },
  { service: "法人設立サポート", price: "55,000円〜" },
  { service: "税務調査立会", price: "110,000円〜/日" },
];

export default function Price() {
  return (
    <>
      <PageHeader
        en="PRICE"
        ja="料金表"
        desc="明確で透明性のある料金体系で、安心してご依頼いただけます。"
      />

      {/* Plans */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-12">MONTHLY PLAN</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.en}
                className={`relative border p-8 ${
                  plan.recommended
                    ? "border-stone-700 bg-stone-800 text-white"
                    : "border-gray-200 bg-white"
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-px left-8 right-8 h-0.5 bg-white/30" />
                )}
                <p
                  className={`font-serif text-xs tracking-[0.4em] mb-2 ${
                    plan.recommended ? "text-white/40" : "text-stone-400"
                  }`}
                >
                  {plan.en}
                </p>
                <h3
                  className={`text-lg font-medium tracking-wider mb-4 ${
                    plan.recommended ? "text-white" : "text-gray-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-xs mb-6 leading-relaxed ${
                    plan.recommended ? "text-white/50" : "text-gray-400"
                  }`}
                >
                  {plan.target}
                </p>
                <div className="border-t border-current/10 pt-6 mb-6">
                  <p
                    className={`font-serif text-sm ${
                      plan.recommended ? "text-white/50" : "text-stone-400"
                    }`}
                  >
                    月額（税込）
                  </p>
                  <p
                    className={`font-serif text-4xl font-light mt-1 ${
                      plan.recommended ? "text-white" : "text-gray-900"
                    }`}
                  >
                    ¥{plan.monthly}
                    <span
                      className={`text-sm font-normal ml-1 ${
                        plan.recommended ? "text-white/40" : "text-stone-400"
                      }`}
                    >
                      〜
                    </span>
                  </p>
                </div>
                <ul className="space-y-2.5">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-3 text-xs ${
                        plan.recommended ? "text-white/70" : "text-gray-600"
                      }`}
                    >
                      <span
                        className={`text-[10px] ${
                          plan.recommended ? "text-white/40" : "text-stone-400"
                        }`}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-gray-400 text-center">
            ※ 表示金額はすべて税込です。詳細はお見積り後にご確認いただけます。
          </p>
        </div>
      </section>

      {/* Additional */}
      <section className="py-24 bg-[#f5f4f0] px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-12">ADDITIONAL SERVICES</p>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-200">
              {additional.map((row) => (
                <tr key={row.service}>
                  <td className="py-4 text-gray-700 tracking-wide">{row.service}</td>
                  <td className="py-4 text-right text-gray-500">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-xs text-gray-400">
            ※ 料金は案件の規模・複雑さにより異なります。まずはお見積りください。
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-6">CONTACT</p>
        <h2 className="font-serif text-3xl font-light text-gray-900 mb-6">お見積りは無料です</h2>
        <p className="text-sm text-gray-500 mb-10">まずはお気軽にご相談ください。</p>
        <Link
          to="/contact"
          className="inline-block text-xs tracking-[0.3em] px-12 py-4 bg-stone-800 text-white hover:bg-stone-900 transition-colors"
        >
          無料相談・お見積り
        </Link>
      </section>
    </>
  );
}
