export default function LightMarbleMockups() {
  const variants = [
    {
      key: "dark",
      name: "V1 — Dark Marble (Prestij)",
      bg: "bg-neutral-950",
      hero:
        "bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.08),transparent_40%),radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.05),transparent_35%)]",
      card: "bg-neutral-900/60 border border-white/10",
      text: "text-neutral-200",
      accent: "from-amber-400/90 to-amber-600/90",
      marbleHint:
        "before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_35%),radial-gradient(circle_at_70%_60%,rgba(255,255,255,0.05),transparent_35%)] before:blur-sm before:pointer-events-none"
    },
    {
      key: "light",
      name: "V2 — Light Minimal (Modern)",
      bg: "bg-neutral-50",
      hero:
        "bg-[radial-gradient(ellipse_at_top_left,rgba(0,0,0,0.05),transparent_40%),radial-gradient(ellipse_at_bottom_right,rgba(0,0,0,0.03),transparent_40%)]",
      card: "bg-white border border-neutral-200/80",
      text: "text-neutral-800",
      accent: "from-neutral-900 to-neutral-700",
      marbleHint:
        "before:absolute before:inset-0 before:bg-[linear-gradient(120deg,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(0deg,rgba(0,0,0,0.03)_1px,transparent_1px)] before:bg-[size:24px_24px,24px_24px] before:opacity-40 before:pointer-events-none"
    },
    {
      key: "warm",
      name: "V3 — Traverten Sıcak (Zanaat)",
      bg: "bg-[#f7f2ea]",
      hero:
        "bg-[radial-gradient(ellipse_at_top_left,rgba(120,82,38,0.08),transparent_40%),radial-gradient(ellipse_at_bottom_right,rgba(120,82,38,0.06),transparent_40%)]",
      card: "bg-[#fffaf2] border border-[#e9decf]",
      text: "text-[#3b2f22]",
      accent: "from-[#c7a269] to-[#8d6e41]",
      marbleHint:
        "before:absolute before:inset-0 before:bg-[radial-gradient(70%_40%_at_30%_20%,rgba(199,162,105,0.15),transparent),radial-gradient(60%_40%_at_70%_60%,rgba(141,110,65,0.08),transparent)] before:pointer-events-none"
    }
  ];

  const Sections = () => (
    <div className="grid gap-6 md:gap-8 lg:gap-10">
      {/* Üstte kısa bilgi kutucukları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Maden’den Mimariye", desc: "Ocağımızdan çıkan taşı fabrikamızda işleyip projelerinize özel çözümler sunuyoruz." },
          { title: "Kalite & Sürdürülebilirlik", desc: "Seçkin bloklar, hassas üretim, uzun ömürlü yüzeyler." },
          { title: "Global Erişim", desc: "ABD ve Avrupa pazarına proje teslim tecrübesi." }
        ].map((i, idx) => (
          <div key={idx} className="group rounded-2xl p-6 lg:p-8 bg-white/5 border border-white/10 backdrop-blur-sm">
            <h4 className="text-base md:text-lg font-semibold tracking-tight opacity-90 group-hover:opacity-100 transition-opacity">{i.title}</h4>
            <p className="mt-2 text-sm opacity-80 leading-relaxed">{i.desc}</p>
          </div>
        ))}
      </div>

      {/* Ürün grupları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: "Mermer", usage: "Zemin, tezgâh, ıslak hacim", cta: "Koleksiyonu Gör" },
          { name: "Traverten", usage: "Dış cephe, havuz kenarı", cta: "Doku & Renkler" },
          { name: "Oniks & Diğerleri", usage: "Özel projeler, aydınlatma", cta: "Proje Talebi" }
        ].map((p, idx) => (
          <div key={idx} className="relative overflow-hidden rounded-2xl aspect-[4/3]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/10 mix-blend-overlay" />
            <div className="absolute inset-0" style={{
              backgroundImage:
                idx === 0
                  ? "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.18), transparent 45%)"
                  : idx === 1
                  ? "radial-gradient(circle at 20% 30%, rgba(0,0,0,0.08), transparent 45%), radial-gradient(circle at 70% 70%, rgba(0,0,0,0.06), transparent 50%)"
                  : "radial-gradient(circle at 40% 30%, rgba(255,255,255,0.2), transparent 45%), radial-gradient(circle at 60% 70%, rgba(255,255,255,0.1), transparent 50%)",
              backgroundColor: idx === 1 ? "#f1e9dd" : idx === 0 ? "#d8d8d8" : "#eee7de"
            }} />
            <div className="relative h-full p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-sm opacity-80">{p.usage}</p>
              </div>
              <button className="self-start px-4 py-2 text-sm rounded-full border border-white/30 bg-white/10 hover:bg-white/20 transition">{p.cta}</button>
            </div>
          </div>
        ))}
      </div>

      {/* Proje vitrin şeridi */}
      <div className="rounded-2xl overflow-hidden border border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {["Otel Lobby", "Villa Banyo", "Perakende Mağaza", "Ofis Zemin"].map((t, i) => (
            <div key={i} className="relative aspect-[4/3]">
              <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15))`,
                backgroundColor: i % 2 ? "#cfcfcf" : "#e5e1dc"
              }} />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-sm opacity-90">{t}</div>
            </div>
          ))}
        </div>
      </div>

      {/* İletişim çağrısı */}
      <div className="rounded-2xl p-6 md:p-8 border border-white/10 bg-white/5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h4 className="text-lg font-semibold">Projeniz için doğru taşı birlikte seçelim</h4>
            <p className="text-sm opacity-80">Teklif & numune talepleri için formu doldurun. 24 saat içinde dönüş.</p>
          </div>
          <div className="flex gap-3">
            <a className="px-5 py-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 transition" href="#">Teklif Al</a>
            <a className="px-5 py-2 rounded-full border border-white/20 hover:bg-white/10 transition" href="#">İletişim</a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Lightmarble.usa — Kurumsal Website Mockup’ları</h1>
        <p className="mb-8 opacity-80 max-w-3xl">Aşağıda e-ticaret olmadan kurumsal sunum ve teklif odaklı üç farklı görsel dil (tema) gösterilmektedir. Her varyant ana sayfa hissi, içerik blokları ve hareketli arka plan dokuları ile mermerin premium kimliğini vurgular.</p>

        {variants.map((v) => (
          <section key={v.key} className={`relative rounded-3xl overflow-hidden mb-12 shadow-2xl ${v.bg} ${v.text}`}>
            {/* HERO */}
            <div className={`relative ${v.hero} ${v.marbleHint}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/0" />
              <header className="relative z-10 flex items-center justify-between px-6 md:px-10 pt-6">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-white/80 to-white/40 border border-white/30 flex items-center justify-center font-bold text-xs text-black/80">LM</div>
                  <div className="leading-tight">
                    <div className="font-semibold tracking-wide uppercase text-xs opacity-80">lightmarble.usa</div>
                    <div className="text-[10px] opacity-70">Marble & Natural Stone</div>
                  </div>
                </div>
                <nav className="hidden md:flex items-center gap-6 text-sm opacity-90">
                  <a href="#">Hakkımızda</a>
                  <a href="#">Ürünler</a>
                  <a href="#">Projeler</a>
                  <a href="#">Katalog</a>
                  <a href="#">İletişim</a>
                </nav>
                <a href="#" className="px-4 py-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 transition text-sm">Teklif Al</a>
              </header>

              <div className="relative z-10 px-6 md:px-10 pt-16 pb-14 md:pt-24 md:pb-24">
                <div className="max-w-3xl">
                  <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Doğadan Mimariye,\nSeçkin Mermer & Doğal Taş</h2>
                  <p className="mt-4 md:mt-6 opacity-85 md:text-lg">Ocağımızdan başlayıp fabrikamızda mükemmelleşen süreç: prestijli projeler için tutarlı kalite, zamanında teslim.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a className={`px-5 py-2 rounded-full text-sm bg-gradient-to-r ${v.accent} text-white shadow`} href="#">Koleksiyonu Keşfet</a>
                    <a className="px-5 py-2 rounded-full text-sm border border-white/30 hover:bg-white/10 transition" href="#">Katalog (PDF)</a>
                  </div>
                </div>
              </div>
            </div>

            <div className={`relative z-10 px-6 md:px-10 py-8 md:py-12 ${v.card.includes('white') ? '' : ''}`}>
              <Sections />
            </div>

            {/* Alt bilgi */}
            <footer className="px-6 md:px-10 pb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 opacity-80">
              <div className="text-sm">© {new Date().getFullYear()} Lightmarble.usa — Denizli • Miami</div>
              <div className="text-xs">TR / EN • Instagram • LinkedIn</div>
            </footer>
          </section>
        ))}

        {/* Notlar */}
        <div className="rounded-2xl border border-neutral-200 p-5 bg-white">
          <h3 className="text-lg font-semibold mb-2">Notlar & Sonraki Adım</h3>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Her tema; renk paleti, tipografi ve doku ile farklı bir marka hissi verir.</li>
            <li>İstediğiniz varyant seçildiğinde alt sayfalar (Ürün detay, Proje galerisi, İletişim formu) aynı dilde üretilebilir.</li>
            <li>Logonuz ve gerçek mermer görselleri eklendiğinde doku efektleri yerine fotoğraf tabanlı vitrin kullanılacaktır.</li>
            <li>İngilizce versiyon için aynı bileşenler çift dilli hazırlanacaktır (TR/EN toggle).</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
