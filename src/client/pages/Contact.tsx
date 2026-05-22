import PageHeader from "../components/PageHeader";
import { useState, type FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    tel: "",
    type: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // In production, POST to /api/contact via Hono backend
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <PageHeader en="CONTACT" ja="お問合せ" />
        <section className="py-32 px-6 text-center">
          <div className="max-w-lg mx-auto">
            <p className="font-serif text-5xl font-light text-stone-300 mb-8">✓</p>
            <h2 className="font-serif text-2xl font-light text-gray-900 mb-4">
              お問合せを受け付けました
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              内容を確認の上、2営業日以内にご連絡いたします。<br />
              しばらくお待ちください。
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        en="CONTACT"
        ja="お問合せ"
        desc="ご相談は無料です。どんな小さなことでもお気軽にご連絡ください。"
      />

      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          {/* Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
            <div className="bg-[#f5f4f0] p-8">
              <p className="font-serif text-xs tracking-[0.3em] text-stone-400 mb-4">TEL</p>
              <p className="text-2xl font-light text-gray-800 tracking-widest">076-000-0000</p>
              <p className="text-xs text-gray-400 mt-2">平日 9:00〜18:00</p>
            </div>
            <div className="bg-[#f5f4f0] p-8">
              <p className="font-serif text-xs tracking-[0.3em] text-stone-400 mb-4">ACCESS</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                〒920-0981<br />
                石川県金沢市片町1丁目
              </p>
            </div>
          </div>

          {/* Google Map */}
          <div className="mb-16 overflow-hidden">
            <p className="font-serif text-xs tracking-[0.3em] text-stone-400 mb-4">MAP</p>
            <div className="w-full h-72 sm:h-96">
              <iframe
                src="https://maps.google.com/maps?q=36.5606848,136.6527164&z=17&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="金沢税理士事務所 アクセスマップ"
              />
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs tracking-[0.15em] text-gray-500 mb-2">
                  お名前 <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-stone-400 transition-colors bg-white"
                  placeholder="山田 太郎"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.15em] text-gray-500 mb-2">
                  会社名・屋号
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-stone-400 transition-colors bg-white"
                  placeholder="株式会社〇〇"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs tracking-[0.15em] text-gray-500 mb-2">
                  メールアドレス <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-stone-400 transition-colors bg-white"
                  placeholder="info@example.com"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.15em] text-gray-500 mb-2">
                  電話番号
                </label>
                <input
                  type="tel"
                  value={form.tel}
                  onChange={(e) => setForm({ ...form, tel: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-stone-400 transition-colors bg-white"
                  placeholder="03-0000-0000"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] text-gray-500 mb-2">
                ご相談の種別
              </label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-stone-400 transition-colors bg-white appearance-none"
              >
                <option value="">選択してください</option>
                <option>税理士顧問について</option>
                <option>決算・申告について</option>
                <option>節税対策について</option>
                <option>開業・会社設立について</option>
                <option>相続について</option>
                <option>その他</option>
              </select>
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] text-gray-500 mb-2">
                お問合せ内容 <span className="text-red-400">*</span>
              </label>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-stone-400 transition-colors bg-white resize-none"
                placeholder="ご相談内容をご記入ください"
              />
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              ご入力いただいた個人情報は、お問合せへの回答にのみ利用し、
              第三者に提供することはございません。
            </p>

            <div className="text-center pt-4">
              <button
                type="submit"
                className="text-xs tracking-[0.3em] px-16 py-4 bg-stone-800 text-white hover:bg-stone-900 transition-colors"
              >
                送信する
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
