import PageHeader from "../components/PageHeader";

export default function About() {
  return (
    <>
      <PageHeader en="ABOUT" ja="KANAZAWAについて" />

      {/* Message */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          <div>
            <img
              src="/portrait2.png"
              alt="代表税理士"
              className="w-full object-cover"
            />
          </div>
          <div className="lg:pt-8">
          <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-8">MESSAGE</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-gray-900 leading-snug mb-12">
            「常に正しく、あなたのために。」<br />
            それが私たちの原点です。
          </h2>
          <div className="space-y-6 text-sm text-gray-600 leading-loose max-w-2xl">
            <p>
              私は、金沢で生まれ育ち、この地の中小企業・個人事業主の方々が
              日々どのような思いで事業に向き合っているかを肌で感じながら育ちました。
              その経験が、税理士を志したきっかけです。
            </p>
            <p>
              金沢大学経済学部を卒業後、税理士資格を取得し、2014年に金沢にて独立開業。
              北陸の地域経済を支える中小企業の経営を、税務・会計の面からサポートしています。
            </p>
            <p>
              伝統と革新が共存する金沢の精神を大切にしながら、クラウド会計やDX推進など
              テクノロジーを積極的に活用し、経営者が本業に集中できる環境をつくります。
            </p>
            <p className="font-medium text-gray-800">
              「私は、これくらいの距離感がちょうどいい。」<br />
              近すぎず、遠すぎず。頼りがいのある存在として、ともに歩んでいきます。
            </p>
          </div>
          <div className="mt-12 border-t border-gray-100 pt-8">
            <p className="text-sm font-medium text-gray-800">代表税理士</p>
            <p className="text-xs text-gray-400 mt-1 tracking-wider">北陸税理士会 金沢支部</p>
          </div>
          </div>
        </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-[#f5f4f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-8">PHILOSOPHY</p>
          <h2 className="font-serif text-3xl lg:text-5xl font-light text-gray-900 mb-4">
            Always Right For You
          </h2>
          <p className="text-sm text-gray-500 mb-16 max-w-lg">
            常に「正しく」「適切」「優れている」「有能」であることを基本理念としています。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { title: "Right = 正しく", desc: "法令・税法に基づいた正確な業務を行い、クライアントの権利を守ります。" },
              { title: "Right = 適切に", desc: "状況に応じた最適な提案を行い、クライアントのニーズに応えます。" },
              { title: "Right = あなたのために", desc: "すべての行動はクライアントの利益を最優先に考えています。" },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8">
                <h3 className="font-serif text-lg font-light text-gray-900 mb-4">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Info */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <p className="font-serif text-xs tracking-[0.4em] text-stone-400 mb-12">OFFICE INFO</p>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-100">
              {[
                { label: "事務所名", value: "金沢税理士事務所" },
                { label: "代表税理士", value: "（代表者名）" },
                { label: "所属", value: "北陸税理士会 金沢支部" },
                { label: "設立", value: "2014年3月" },
                { label: "所在地", value: "〒920-0981 石川県金沢市片町1丁目" },
                { label: "TEL", value: "076-000-0000" },
                { label: "FAX", value: "076-000-0001" },
                { label: "主要業務", value: "法人税・所得税・相続税申告、税務相談、経営コンサルティング" },
              ].map((row) => (
                <tr key={row.label}>
                  <th className="py-5 pr-8 text-left text-xs font-normal text-gray-400 tracking-wider w-32 align-top">
                    {row.label}
                  </th>
                  <td className="py-5 text-gray-700 leading-relaxed">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
