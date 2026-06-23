import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// ─── JSON DATA ────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, name: "Pizza Margherita", price: 75000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38", category: "Pizza", tag: "Best Seller" },
  { id: 2, name: "Burger Sedap Spesial", price: 55000, image: "https://images.unsplash.com/photo-1550547660-d9450f859349", category: "Burger", tag: "Popular" },
  { id: 3, name: "Healthy Salad Bowl", price: 45000, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c", category: "Salad", tag: "Healthy" },
  { id: 4, name: "Ramen Tonkotsu", price: 65000, image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d", category: "Noodle", tag: "New" },
  { id: 5, name: "Nasi Goreng Spesial", price: 40000, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19", category: "Rice", tag: "Favorite" },
  { id: 6, name: "Sushi Platter", price: 95000, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe", category: "Japanese", tag: "Premium" },
  { id: 7, name: "Pasta Carbonara", price: 70000, image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb", category: "Pasta", tag: "Popular" },
  { id: 8, name: "Grilled Chicken", price: 60000, image: "https://images.unsplash.com/photo-1432139509613-5c4255815697", category: "Grill", tag: "Healthy" },
];

const TESTIMONIALS = [
  { id: 1, name: "Anisa Rahma", role: "Food Blogger", avatar: "https://avatar-placeholder.iran.liara.run/public/100/anisa", text: "Sedap benar-benar mengubah cara saya menikmati makanan. Pengirimannya selalu tepat waktu dan rasanya konsisten enak setiap hari!" },
  { id: 2, name: "Budi Santoso", role: "Software Engineer", avatar: "https://avatar-placeholder.iran.liara.run/public/100/budi", text: "Saya order hampir setiap hari buat makan siang. Menu variatif dan harganya worth banget. Highly recommended untuk semua orang!" },
  { id: 3, name: "Citra Dewi", role: "Marketing Manager", avatar: "https://avatar-placeholder.iran.liara.run/public/100/citra", text: "Healthy Salad dari Sedap jadi pilihan diet harianku. Segar, enak, dan porsinya pas. Aplikasinya juga gampang dipakai." },
  { id: 4, name: "Dimas Pratama", role: "Mahasiswa", avatar: "https://avatar-placeholder.iran.liara.run/public/100/dimas", text: "Harga terjangkau tapi kualitas nggak murahan. Cocok banget buat anak kos yang pengen makan enak tanpa keluar jauh." },
  { id: 5, name: "Eka Puspita", role: "Dokter", avatar: "https://avatar-placeholder.iran.liara.run/public/100/eka", text: "Pilihan menu sehatnya lengkap dan bergizi. Saya rekomendasikan Sedap ke semua pasien yang ingin pola makan lebih baik." },
];

const PARTNERS = [
  { name: "GoFood", logo: "🟢" },
  { name: "GrabFood", logo: "🟡" },
  { name: "ShopeeFood", logo: "🟠" },
  { name: "Tokopedia", logo: "🟢" },
  { name: "OVO", logo: "🟣" },
  { name: "BCA", logo: "🔵" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Tentang", href: "#about" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Kontak", href: "#footer" },
];

const TAG_COLORS = {
  "Best Seller": { bg: "rgba(34,197,94,0.15)", color: "#22C55E" },
  "Popular":     { bg: "rgba(59,130,246,0.15)", color: "#60A5FA" },
  "Healthy":     { bg: "rgba(245,158,11,0.15)", color: "#FBBF24" },
  "New":         { bg: "rgba(244,63,94,0.15)",  color: "#FB7185" },
  "Favorite":    { bg: "rgba(168,85,247,0.15)", color: "#C084FC" },
  "Premium":     { bg: "rgba(251,191,36,0.15)", color: "#F59E0B" },
};

const fmt = (n) => "Rp " + n.toLocaleString("id-ID");

// ─── COMPONENT ───────────────────────────────────────────────
export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans','Segoe UI',sans-serif", background: "#080B0F", color: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        a { text-decoration:none; }
        img { display:block; }

        .nav-a { color:#999; font-size:14.5px; font-weight:500; transition:color .2s; position:relative; padding:4px 0; }
        .nav-a::after { content:''; position:absolute; bottom:-3px; left:0; right:0; height:2px; background:#22C55E; border-radius:2px; transform:scaleX(0); transition:transform .2s; }
        .nav-a:hover { color:#fff; }
        .nav-a:hover::after { transform:scaleX(1); }

        .btn-g { background:linear-gradient(135deg,#22C55E,#16A34A); color:#fff; border:none; padding:13px 28px; border-radius:50px; font-weight:700; font-size:14px; cursor:pointer; transition:transform .2s, box-shadow .2s; font-family:inherit; letter-spacing:.2px; }
        .btn-g:hover { transform:translateY(-2px); box-shadow:0 10px 32px rgba(34,197,94,.35); }
        .btn-o { background:transparent; color:#fff; border:1.5px solid rgba(255,255,255,.18); padding:12px 28px; border-radius:50px; font-weight:600; font-size:14px; cursor:pointer; transition:all .2s; font-family:inherit; }
        .btn-o:hover { border-color:#22C55E; color:#22C55E; }

        .card { background:#111519; border:1px solid rgba(255,255,255,.06); border-radius:20px; overflow:hidden; transition:transform .25s, box-shadow .25s, border-color .25s; }
        .card:hover { transform:translateY(-6px); box-shadow:0 24px 60px rgba(0,0,0,.45); border-color:rgba(34,197,94,.25); }

        .chip { display:inline-flex; align-items:center; gap:6px; background:rgba(34,197,94,.1); border:1px solid rgba(34,197,94,.25); color:#22C55E; font-size:12.5px; font-weight:700; padding:5px 16px; border-radius:50px; margin-bottom:18px; letter-spacing:.4px; text-transform:uppercase; }

        .orb { position:absolute; border-radius:50%; filter:blur(120px); pointer-events:none; }
        .grid-dots { position:absolute; inset:0; background-image:radial-gradient(rgba(255,255,255,.028) 1px,transparent 1px); background-size:38px 38px; pointer-events:none; }
        .grad-text { background:linear-gradient(135deg,#22C55E,#86EFAC); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }

        .stat-val { font-size:38px; font-weight:800; background:linear-gradient(135deg,#22C55E,#86EFAC); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; line-height:1.1; }

        .tcard { background:#111519; border:1px solid rgba(255,255,255,.06); border-radius:20px; padding:26px; transition:border-color .25s; }
        .tcard:hover { border-color:rgba(34,197,94,.25); }

        .fcard { background:#111519; border:1px solid rgba(255,255,255,.06); border-radius:18px; padding:28px 24px; transition:transform .25s, border-color .25s; }
        .fcard:hover { transform:translateY(-4px); border-color:rgba(34,197,94,.3); }

        @media(max-width:768px) {
          .hide-m { display:none !important; }
          .show-m { display:flex !important; }
          .g-2 { grid-template-columns:1fr 1fr !important; }
          .g-1 { grid-template-columns:1fr !important; }
          .hero-h { font-size:36px !important; }
          .stats-g { grid-template-columns:1fr 1fr !important; }
        }
      `}</style>

      {/* ══ NAVBAR ══ */}
      <nav id="home" style={{
        position:"fixed", top:0, left:0, right:0, zIndex:200,
        height:68, display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 40px",
        background: scrolled ? "rgba(8,11,15,.88)" : "transparent",
        backdropFilter: scrolled ? "blur(22px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.07)" : "1px solid transparent",
        transition:"all .3s",
      }}>
        {/* LOGO */}
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:10, background:"linear-gradient(135deg,#22C55E,#16A34A)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🍽️</div>
          <span style={{ fontSize:21, fontWeight:800, letterSpacing:"-0.4px" }}>Sedap</span>
        </div>

        {/* NAV LINKS */}
        <div className="hide-m" style={{ display:"flex", gap:32 }}>
          {NAV_LINKS.map(l => <a key={l.label} href={l.href} className="nav-a">{l.label}</a>)}
        </div>

        {/* AUTH BUTTONS */}
        <div className="hide-m" style={{ display:"flex", gap:10 }}>
          <Link to="/login"><button className="btn-o" style={{ padding:"9px 22px" }}>Login</button></Link>
          <Link to="/register"><button className="btn-g" style={{ padding:"9px 22px" }}>Register</button></Link>
        </div>

        {/* HAMBURGER */}
        <button className="btn-o show-m" onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display:"none", padding:"7px 14px", fontSize:20, borderRadius:10 }}>
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div style={{ position:"fixed", top:68, left:0, right:0, zIndex:199, background:"#0D1117", padding:"20px 32px 28px", borderBottom:"1px solid rgba(255,255,255,.07)", display:"flex", flexDirection:"column", gap:16 }}>
          {NAV_LINKS.map(l => <a key={l.label} href={l.href} className="nav-a" style={{ fontSize:16 }} onClick={() => setMobileOpen(false)}>{l.label}</a>)}
          <div style={{ display:"flex", gap:10, marginTop:8 }}>
            <Link to="/login" style={{ flex:1 }}><button className="btn-o" style={{ width:"100%" }}>Login</button></Link>
            <Link to="/register" style={{ flex:1 }}><button className="btn-g" style={{ width:"100%" }}>Register</button></Link>
          </div>
        </div>
      )}

      {/* ══ HERO ══ */}
      <section style={{ minHeight:"100vh", position:"relative", display:"flex", alignItems:"center", paddingTop:68, overflow:"hidden" }}>
        <div className="orb" style={{ width:640, height:640, background:"rgba(34,197,94,.11)", top:"-120px", right:"-160px" }} />
        <div className="orb" style={{ width:400, height:400, background:"rgba(59,130,246,.07)", bottom:"0", left:"-100px" }} />
        <div className="grid-dots" />

        <div style={{ maxWidth:1200, margin:"0 auto", padding:"64px 40px", width:"100%", position:"relative", zIndex:1 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
            <div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", borderRadius:50, padding:"7px 18px", fontSize:13, color:"#aaa", marginBottom:28 }}>
                <span style={{ background:"#22C55E", color:"#fff", fontSize:10, fontWeight:700, padding:"2px 9px", borderRadius:50, textTransform:"uppercase", letterSpacing:.6 }}>NEW</span>
                Gratis ongkir untuk 100 pelanggan pertama! 🎉
              </div>

              <h1 className="hero-h" style={{ fontSize:58, fontWeight:800, lineHeight:1.1, letterSpacing:"-1.5px", marginBottom:22 }}>
                Makanan Lezat,
                <br /><span className="grad-text">Cepat & Sedap</span>
                <br />Sampai Pintu Rumah
              </h1>

              <p style={{ fontSize:17, color:"#888", lineHeight:1.8, marginBottom:36, maxWidth:440 }}>
                Pesan makanan favoritmu dari ratusan restoran terbaik. Bahan segar, chef berpengalaman, dan pengiriman kilat dalam 30 menit.
              </p>

              <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:44 }}>
                <a href="#menu"><button className="btn-g" style={{ display:"flex", alignItems:"center", gap:8, fontSize:15, padding:"14px 30px" }}>🛒 Order Sekarang</button></a>
                <a href="#menu"><button className="btn-o" style={{ display:"flex", alignItems:"center", gap:8, fontSize:15, padding:"14px 30px" }}>▶ Lihat Menu</button></a>
              </div>

              <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                <div style={{ display:"flex" }}>
                  {["#22C55E","#3B82F6","#F59E0B","#EF4444"].map((c,i) => (
                    <div key={i} style={{ width:36, height:36, borderRadius:"50%", background:c, border:"2.5px solid #080B0F", marginLeft:i>0?-10:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>
                      {["😊","😋","🤤","😍"][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontWeight:700, fontSize:14 }}>50.000+ pelanggan puas</div>
                  <div style={{ color:"#888", fontSize:12 }}>⭐⭐⭐⭐⭐ Rating 4.9/5</div>
                </div>
              </div>
            </div>

            {/* HERO IMAGE */}
            <div className="hide-m" style={{ position:"relative" }}>
              <div style={{ borderRadius:28, overflow:"hidden", border:"1px solid rgba(255,255,255,.08)", position:"relative" }}>
                <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" alt="Makanan Sedap" style={{ width:"100%", height:480, objectFit:"cover" }} />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(8,11,15,.6) 0%,transparent 55%)" }} />
              </div>
              {/* float: delivery */}
              <div style={{ position:"absolute", bottom:28, left:-32, background:"#111519", border:"1px solid rgba(255,255,255,.1)", borderRadius:16, padding:"13px 18px", display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:40, height:40, borderRadius:12, background:"rgba(34,197,94,.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🛵</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:13 }}>On the way!</div>
                  <div style={{ color:"#22C55E", fontSize:12, fontWeight:600 }}>Tiba dalam 15 menit</div>
                </div>
              </div>
              {/* float: rating */}
              <div style={{ position:"absolute", top:24, right:-20, background:"#111519", border:"1px solid rgba(255,255,255,.1)", borderRadius:16, padding:"12px 18px", display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:22 }}>⭐</span>
                <div>
                  <div style={{ fontWeight:800, fontSize:17 }}>4.9</div>
                  <div style={{ color:"#888", fontSize:11 }}>App Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section id="about" style={{ padding:"80px 40px", position:"relative", overflow:"hidden" }}>
        <div className="orb" style={{ width:500, height:500, background:"rgba(34,197,94,.07)", top:"50%", left:"50%", transform:"translate(-50%,-50%)" }} />
        <div style={{ maxWidth:1200, margin:"0 auto", position:"relative", zIndex:1 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
            <div>
              <div className="chip">✨ Tentang Sedap</div>
              <h2 style={{ fontSize:42, fontWeight:800, letterSpacing:"-1px", marginBottom:20, lineHeight:1.15 }}>
                Kami Hadirkan <span className="grad-text">Cita Rasa Terbaik</span> ke Pintumu
              </h2>
              <p style={{ color:"#888", fontSize:16, lineHeight:1.85, marginBottom:20 }}>
                <strong style={{ color:"#ccc" }}>Sedap</strong> adalah platform pemesanan makanan online yang menghubungkan kamu dengan restoran-restoran terbaik di kotamu. Didirikan pada 2022, kami telah melayani lebih dari 50.000 pelanggan puas di seluruh Indonesia.
              </p>
              <p style={{ color:"#888", fontSize:16, lineHeight:1.85, marginBottom:32 }}>
                Misi kami sederhana: <em style={{ color:"#22C55E" }}>memastikan makanan lezat selalu tersedia dalam genggamanmu</em> — kapan saja, di mana saja, dengan harga yang terjangkau dan kualitas yang tidak pernah mengecewakan.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                {[
                  { icon:"🚀", t:"Pengiriman Cepat", d:"Rata-rata 30 menit sampai" },
                  { icon:"🌿", t:"Bahan Segar", d:"Dipilih langsung tiap hari" },
                  { icon:"👨‍🍳", t:"Chef Profesional", d:"Pengalaman 10+ tahun" },
                  { icon:"💳", t:"Bayar Fleksibel", d:"10+ metode pembayaran" },
                ].map((f,i) => (
                  <div key={i} className="fcard">
                    <div style={{ fontSize:26, marginBottom:10 }}>{f.icon}</div>
                    <div style={{ fontWeight:700, fontSize:14, marginBottom:5 }}>{f.t}</div>
                    <div style={{ color:"#777", fontSize:13 }}>{f.d}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* stats */}
            <div>
              <div style={{ background:"#111519", border:"1px solid rgba(255,255,255,.07)", borderRadius:24, padding:"40px 36px" }}>
                <div className="stats-g" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32 }}>
                  {[
                    { value:"50K+", label:"Happy Customers" },
                    { value:"200+", label:"Menu Items" },
                    { value:"30 Min", label:"Avg. Delivery" },
                    { value:"4.9★", label:"App Rating" },
                    { value:"100+", label:"Partner Restaurants" },
                    { value:"24/7", label:"Customer Support" },
                  ].map((s,i) => (
                    <div key={i} style={{ textAlign:"center", padding:"12px 0", borderBottom: i<4 ? "1px solid rgba(255,255,255,.05)" : "none" }}>
                      <div className="stat-val">{s.value}</div>
                      <div style={{ color:"#777", fontSize:13, marginTop:5, fontWeight:500 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PRODUK UNGGULAN ══ */}
      <section id="menu" style={{ padding:"80px 40px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div className="chip">🍴 Produk Unggulan</div>
            <h2 style={{ fontSize:42, fontWeight:800, letterSpacing:"-1px", marginBottom:14 }}>Menu Favorit Pelanggan</h2>
            <p style={{ color:"#888", fontSize:17, maxWidth:460, margin:"0 auto" }}>Dimasak fresh setiap hari oleh chef berpengalaman dengan bahan-bahan pilihan.</p>
          </div>

          <div className="g-2" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
            {PRODUCTS.map(p => {
              const tag = TAG_COLORS[p.tag] || { bg:"rgba(255,255,255,.1)", color:"#fff" };
              return (
                <div key={p.id} className="card">
                  <div style={{ position:"relative" }}>
                    <img src={p.image} alt={p.name} style={{ width:"100%", height:190, objectFit:"cover" }} />
                    <div style={{ position:"absolute", top:10, left:10 }}>
                      <span style={{ fontSize:10, fontWeight:700, padding:"4px 11px", borderRadius:50, letterSpacing:.5, textTransform:"uppercase", background:tag.bg, color:tag.color }}>{p.tag}</span>
                    </div>
                  </div>
                  <div style={{ padding:"18px 18px 20px" }}>
                    <div style={{ color:"#666", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:.8, marginBottom:6 }}>{p.category}</div>
                    <h3 style={{ fontSize:16, fontWeight:700, marginBottom:10, lineHeight:1.35 }}>{p.name}</h3>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                      <span style={{ fontSize:17, fontWeight:800, color:"#22C55E" }}>{fmt(p.price)}</span>
                      <button className="btn-g" style={{ padding:"7px 16px", fontSize:12 }}>+ Order</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign:"center", marginTop:44 }}>
            <button className="btn-o" style={{ fontSize:15, padding:"13px 36px" }}>Lihat Semua Menu →</button>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONI ══ */}
      <section id="testimoni" style={{ padding:"80px 40px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <div className="chip">💬 Ulasan Pengguna</div>
            <h2 style={{ fontSize:42, fontWeight:800, letterSpacing:"-1px", marginBottom:14 }}>Kata Mereka Tentang Sedap</h2>
            <p style={{ color:"#888", fontSize:17 }}>Lebih dari 50 ribu pelanggan sudah merasakan kelezatan Sedap.</p>
          </div>

          <div className="g-1" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {TESTIMONIALS.slice(0,3).map(t => (
              <div key={t.id} className="tcard">
                <div style={{ display:"flex", marginBottom:14 }}>
                  {"★★★★★".split("").map((s,j) => <span key={j} style={{ color:"#FBBF24", fontSize:15 }}>{s}</span>)}
                </div>
                <p style={{ color:"#bbb", fontSize:14.5, lineHeight:1.8, marginBottom:20 }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <img src={`${t.avatar}`} alt={t.name}
                    onError={e => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }}
                    style={{ width:44, height:44, borderRadius:"50%", objectFit:"cover" }} />
                  <div style={{ width:44, height:44, borderRadius:"50%", background:"#22C55E", display:"none", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14, flexShrink:0 }}>
                    {t.name.slice(0,2).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:14 }}>{t.name}</div>
                    <div style={{ color:"#777", fontSize:12 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 2 row testimonials below */}
          <div className="g-1" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginTop:20 }}>
            {TESTIMONIALS.slice(3).map(t => (
              <div key={t.id} className="tcard" style={{ display:"flex", gap:18, alignItems:"flex-start" }}>
                <img src={`${t.avatar}`} alt={t.name}
                  onError={e => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }}
                  style={{ width:48, height:48, borderRadius:"50%", objectFit:"cover", flexShrink:0 }} />
                <div style={{ width:48, height:48, borderRadius:"50%", background:"#3B82F6", display:"none", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14, flexShrink:0 }}>
                  {t.name.slice(0,2).toUpperCase()}
                </div>
                <div>
                  <div style={{ display:"flex", marginBottom:8 }}>
                    {"★★★★★".split("").map((s,j) => <span key={j} style={{ color:"#FBBF24", fontSize:13 }}>{s}</span>)}
                  </div>
                  <p style={{ color:"#bbb", fontSize:14, lineHeight:1.75, marginBottom:12 }}>"{t.text}"</p>
                  <div style={{ fontWeight:700, fontSize:13 }}>{t.name} <span style={{ color:"#777", fontWeight:400 }}>· {t.role}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ padding:"20px 40px 80px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ position:"relative", background:"linear-gradient(135deg,#0f2d1a,#0a1f12,#0d2518)", border:"1px solid rgba(34,197,94,.2)", borderRadius:32, padding:"68px 48px", textAlign:"center", overflow:"hidden" }}>
            <div className="orb" style={{ width:400, height:400, background:"rgba(34,197,94,.15)", top:"50%", left:"50%", transform:"translate(-50%,-50%)" }} />
            <div style={{ position:"relative", zIndex:1 }}>
              <div className="chip">🎁 Promo Spesial</div>
              <h2 style={{ fontSize:48, fontWeight:800, letterSpacing:"-1px", marginBottom:16, lineHeight:1.1 }}>
                Siap Menikmati <span className="grad-text">Makanan Sedap?</span>
              </h2>
              <p style={{ color:"#aaa", fontSize:17, marginBottom:36, maxWidth:460, margin:"0 auto 36px" }}>
                Daftar sekarang dan dapatkan diskon 30% untuk order pertamamu!
              </p>
              <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
                <Link to="/register"><button className="btn-g" style={{ fontSize:15, padding:"14px 34px" }}>🚀 Daftar Gratis</button></Link>
                <Link to="/login"><button className="btn-o" style={{ fontSize:15, padding:"14px 34px" }}>Masuk Akun</button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer id="footer" style={{ borderTop:"1px solid rgba(255,255,255,.07)", padding:"60px 40px 36px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1.5fr", gap:48, marginBottom:48 }}>

            {/* BRAND */}
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                <div style={{ width:36, height:36, borderRadius:11, background:"linear-gradient(135deg,#22C55E,#16A34A)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🍽️</div>
                <span style={{ fontSize:22, fontWeight:800 }}>Sedap</span>
              </div>
              <p style={{ color:"#666", fontSize:14, lineHeight:1.8, maxWidth:280, marginBottom:22 }}>
                Platform pemesanan makanan online terpercaya. Pesan sekarang, nikmati dalam 30 menit.
              </p>
              {/* SOSIAL MEDIA */}
              <div style={{ display:"flex", gap:10 }}>
                {[
                  { icon:"📘", label:"Facebook", url:"https://facebook.com" },
                  { icon:"📸", label:"Instagram", url:"https://instagram.com" },
                  { icon:"🐦", label:"Twitter/X", url:"https://twitter.com" },
                  { icon:"▶️", label:"YouTube", url:"https://youtube.com" },
                ].map((s,i) => (
                  <a key={i} href={s.url} target="_blank" rel="noreferrer" title={s.label}
                    style={{ width:38, height:38, borderRadius:10, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.08)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, transition:"background .2s, border-color .2s", textDecoration:"none" }}
                    onMouseEnter={e => { e.currentTarget.style.background="rgba(34,197,94,.12)"; e.currentTarget.style.borderColor="rgba(34,197,94,.3)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,.05)"; e.currentTarget.style.borderColor="rgba(255,255,255,.08)"; }}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* MENU */}
            <div>
              <h4 style={{ fontWeight:700, fontSize:14, marginBottom:18, color:"#fff", textTransform:"uppercase", letterSpacing:.8 }}>Menu</h4>
              {["Pizza","Burger","Salad","Ramen","Nasi Goreng","Sushi"].map(m => (
                <a key={m} href="#menu" style={{ display:"block", color:"#666", fontSize:14, marginBottom:10, transition:"color .2s" }}
                  onMouseEnter={e => e.target.style.color="#22C55E"}
                  onMouseLeave={e => e.target.style.color="#666"}>{m}</a>
              ))}
            </div>

            {/* PERUSAHAAN */}
            <div>
              <h4 style={{ fontWeight:700, fontSize:14, marginBottom:18, color:"#fff", textTransform:"uppercase", letterSpacing:.8 }}>Perusahaan</h4>
              {["Tentang Kami","Karir","Blog","Press Kit","Kebijakan Privasi"].map(l => (
                <a key={l} href="#" style={{ display:"block", color:"#666", fontSize:14, marginBottom:10, transition:"color .2s" }}
                  onMouseEnter={e => e.target.style.color="#22C55E"}
                  onMouseLeave={e => e.target.style.color="#666"}>{l}</a>
              ))}
            </div>

            {/* KONTAK */}
            <div>
              <h4 style={{ fontWeight:700, fontSize:14, marginBottom:18, color:"#fff", textTransform:"uppercase", letterSpacing:.8 }}>Kontak</h4>
              {[
                { icon:"📍", text:"Jl. Raya Sudirman No. 45,\nJakarta Pusat, 10220" },
                { icon:"📧", text:"hello@sedap.id" },
                { icon:"📞", text:"+62 812-3456-7890" },
                { icon:"🕐", text:"Senin–Minggu, 08.00–22.00 WIB" },
              ].map((c,i) => (
                <div key={i} style={{ display:"flex", gap:10, marginBottom:14, alignItems:"flex-start" }}>
                  <span style={{ fontSize:16, flexShrink:0, marginTop:1 }}>{c.icon}</span>
                  <span style={{ color:"#666", fontSize:13.5, lineHeight:1.65, whiteSpace:"pre-line" }}>{c.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PARTNER LOGOS */}
          <div style={{ borderTop:"1px solid rgba(255,255,255,.06)", paddingTop:36, marginBottom:32 }}>
            <p style={{ color:"#555", fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:1, marginBottom:20, textAlign:"center" }}>Partner & Pembayaran</p>
            <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
              {PARTNERS.map(p => (
                <div key={p.name} style={{ background:"#111519", border:"1px solid rgba(255,255,255,.07)", borderRadius:12, padding:"10px 22px", display:"flex", alignItems:"center", gap:10, transition:"border-color .2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor="rgba(34,197,94,.3)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor="rgba(255,255,255,.07)"}>
                  <span style={{ fontSize:20 }}>{p.logo}</span>
                  <span style={{ fontSize:13, fontWeight:600, color:"#888" }}>{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
            <p style={{ color:"#555", fontSize:13 }}>© 2026 Sedap. All rights reserved. Made with ❤️ in Indonesia.</p>
            <div style={{ display:"flex", gap:20 }}>
              {["Privacy Policy","Terms of Service","Cookie Policy"].map(l => (
                <a key={l} href="#" style={{ color:"#555", fontSize:12, transition:"color .2s" }}
                  onMouseEnter={e => e.target.style.color="#22C55E"}
                  onMouseLeave={e => e.target.style.color="#555"}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}