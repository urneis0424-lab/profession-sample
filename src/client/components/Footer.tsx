import { Link } from "react-router-dom";

const footerLinks = [
  { label: "KANAZAWAについて", href: "/about" },
  { label: "サービスについて", href: "/service" },
  { label: "料金表", href: "/price" },
  { label: "お知らせ", href: "/news" },
  { label: "お問合せ", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <p className="font-serif text-3xl font-light tracking-[0.25em] mb-2">KANAZAWA</p>
            <p className="text-xs text-white/50 tracking-[0.15em] mb-6">金沢税理士事務所</p>
            <p className="text-xs text-white/40 leading-loose tracking-wide">
              ALWAYS RIGHT FOR YOU
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs tracking-[0.2em] text-white/40 mb-6 font-serif">NAVIGATION</p>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-xs text-white/60 tracking-[0.1em] hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Office Info */}
          <div>
            <p className="text-xs tracking-[0.2em] text-white/40 mb-6 font-serif">OFFICE</p>
            <div className="space-y-2 text-xs text-white/60 leading-relaxed">
              <p>北陸税理士会 金沢支部</p>
              <p className="mt-4">〒920-0981</p>
              <p>石川県金沢市片町1丁目</p>
              <p className="mt-4">TEL: 076-000-0000</p>
              <p>FAX: 076-000-0001</p>
            </div>
            {/* Social */}
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="w-8 h-8 border border-white/20 flex items-center justify-center text-white/40 hover:text-white hover:border-white/60 transition-colors text-xs"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="#"
                className="w-8 h-8 border border-white/20 flex items-center justify-center text-white/40 hover:text-white hover:border-white/60 transition-colors text-xs"
                aria-label="Facebook"
              >
                FB
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/30 tracking-widest">
            © {new Date().getFullYear()} KANAZAWA TAX ACCOUNTING OFFICE. ALL RIGHTS RESERVED.
          </p>
          <Link
            to="/privacy"
            className="text-[11px] text-white/30 hover:text-white/60 tracking-widest transition-colors"
          >
            個人情報保護方針
          </Link>
        </div>
      </div>
    </footer>
  );
}
