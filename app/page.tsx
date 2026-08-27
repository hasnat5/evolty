'use client'
import { AsciiChargingStation } from "@/components/AsciiChargingStation";
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner";
import { api } from "@/convex/_generated/api";
import { RiArrowRightLine, RiArrowRightUpLine, RiChargingPile2Line, RiCheckboxCircleFill, RiCloseLine, RiFlashlightLine, RiLineChartLine, RiMailLine, RiMapPin2Line, RiMenuLine, RiRouteLine } from "@remixicon/react";
import { useMutation, useQuery } from "convex/react";
import { useEffect, useState, FormEvent } from "react";
import { toast } from "sonner";

const navItems = [
  { label: "Solusi", href: "#solusi" },
  { label: "Cara kerja", href: "#cara-kerja" },
  { label: "Pasar Indonesia", href: "#pasar" },
  { label: "Harga", href: "#harga" },
];

const candidate = { city: "Tangerang", zone: "GLAM ON AEON BSD", score: 87, payback: "4.1 tahun" };

const capabilities = [
  { icon: RiMapPin2Line, title: "AI-powered demand mapping", copy: "Petakan area berpermintaan tinggi menggunakan trafik, adopsi EV, durasi kunjungan, dan fasilitas di sekitar lokasi." },
  { icon: RiRouteLine, title: "Real-time data integration", copy: "Hubungkan data kendaraan, charger, dan penyedia jaringan untuk memperkuat akurasi prediksi serta utilisasi." },
  { icon: RiLineChartLine, title: "Revenue & ROI simulation", copy: "Prediksi potensi penggunaan, pendapatan, biaya energi, dan payback period sebelum satu charger dibangun." },
];

function SectionMeta({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`text-sm font-medium tracking-[-.01em] ${dark ? "text-emerald-300" : "text-emerald-700"}`}>{children}</p>;
}

function LightPill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 border border-emerald-300/35 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[.11em] text-emerald-100">{children}</span>;
}

function CandidateSnapshot() {
  return <aside className="mt-8 border bg-neutral-50 p-5 sm:flex sm:items-center sm:justify-between sm:gap-7 sm:p-6"><div><p className="text-sm font-medium text-emerald-700">Contoh pembacaan lokasi</p><p className="mt-1 text-lg font-semibold tracking-[-.04em]">{candidate.city} · {candidate.zone}</p></div><dl className="mt-5 grid grid-cols-2 gap-x-8 border-t pt-5 sm:mt-0 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0"><div><dt className="text-xs text-muted-foreground">Demand score</dt><dd className="mt-1 text-2xl font-semibold tracking-[-.05em] text-emerald-700">{candidate.score}<span className="text-sm text-muted-foreground">/100</span></dd></div><div><dt className="text-xs text-muted-foreground">Payback model</dt><dd className="mt-1 text-2xl font-semibold tracking-[-.05em]">{candidate.payback}</dd></div></dl></aside>;
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [waitlisted, setWaitlisted] = useState(false);


  const joinWaitlist = useMutation(api.waitlist.joinWaitlist);


  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 44);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  const showToast = (title: string, description: string) => toast(title, { description });
  const submitWaitlist = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes("@")) {
      showToast("Masukkan email yang valid", "Gunakan alamat email kerja Anda agar tim Evolty dapat menghubungi Anda.");
      return;
    }

    setLoading(true);

    try {
      await joinWaitlist({ email });
      setWaitlisted(true)
      setEmail("");
    } catch (error) {
      console.error("Failed to join waitlist:", error);
    } finally {
      setLoading(false);
      showToast("Anda sudah masuk waitinglist Evolty", "Kami akan menghubungi Anda saat akses awal tersedia.");
    }

    // await joinWaitlist({ email });
    // setWaitlisted(true);
    // setEmail("");

  };

  const navTone = scrolled || menuOpen ? "text-muted-foreground hover:text-foreground" : "text-neutral-200 hover:text-white";
  const headerSurface = scrolled || menuOpen ? "border-b border-border bg-white/95 shadow-sm backdrop-blur-xl" : "border-b border-transparent bg-transparent";

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-emerald-200">
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${headerSurface}`}>
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 lg:px-8">
          <a href="#top" className="flex" aria-label="Evolty home"><img src={scrolled || menuOpen ? "/assets/images/evolty-logo-dark.webp" : "/assets/images/evolty-logo-white.webp"} alt="Evolty" className="h-9 w-auto max-w-[152px] object-contain object-left" /></a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">{navItems.map((item) => <a key={item.href} href={item.href} className={`text-sm transition-colors ${navTone}`}>{item.label}</a>)}</nav>
          <div className="hidden items-center gap-3 lg:flex"><button onClick={() => showToast("Portal operator segera hadir", "Gunakan waitinglist untuk mendapatkan akses pertama.")} className={`text-sm font-medium transition-colors ${navTone}`}>Portal operator</button><Button onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })} className="h-10 rounded-none bg-emerald-700 px-4 text-xs text-white hover:bg-emerald-600">Gabung waitinglist <RiArrowRightUpLine className="ml-2 size-4" /></Button></div>
          <button className={`grid size-10 place-items-center border transition-colors lg:hidden ${scrolled || menuOpen ? "border-neutral-200 text-foreground" : "border-white/30 text-white"}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}>{menuOpen ? <RiCloseLine className="size-5" /> : <RiMenuLine className="size-5" />}</button>
        </div>
        {menuOpen && <div className="border-t bg-white px-5 py-4 lg:hidden"><nav className="flex flex-col">{navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between border-b py-3 text-base font-medium">{item.label}<RiArrowRightLine className="size-4" /></a>)}<Button onClick={() => { setMenuOpen(false); document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-4 h-11 rounded-none bg-emerald-700 text-white">Gabung waitinglist</Button></nav></div>}
      </header>

      <main id="top">
        <section className="relative min-h-[760px] overflow-hidden border-b bg-neutral-950 pt-[72px] text-white lg:min-h-[780px]"><img src="/assets/images/evolty-indonesia-charging-network.webp" alt="EV charging station in an Indonesian urban setting" className="absolute inset-0 h-full w-full object-cover opacity-35" /><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,.98)_0%,rgba(10,10,10,.92)_40%,rgba(10,10,10,.4)_100%)]" /><div className="relative mx-auto max-w-[1440px] px-5 py-14 lg:px-8 lg:py-20"><div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center"><div className="max-w-[760px]"><h1 data-hero-reveal className="text-[clamp(3.6rem,7.3vw,7.4rem)] font-semibold leading-[.88] tracking-[-.07em]">Bangun SPKLU di titik yang <span className="text-emerald-400">tepat</span></h1><p data-hero-reveal className="mt-7 max-w-[510px] text-lg leading-[1.55] text-neutral-300">Evolty memprediksi lokasi optimal, permintaan, utilisasi, dan profitabilitas infrastruktur pengisian kendaraan listrik di Indonesia.</p><div data-hero-reveal className="mt-9 flex flex-wrap gap-3"><Button onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })} className="h-12 rounded-none bg-emerald-600 px-5 text-sm text-white hover:bg-emerald-500">Gabung waitinglist <RiArrowRightUpLine className="ml-2 size-4" /></Button><button onClick={() => document.getElementById("cara-kerja")?.scrollIntoView({ behavior: "smooth" })} className="h-12 border border-white/30 px-5 text-sm font-medium text-white transition-colors hover:border-emerald-400 hover:text-emerald-300">Lihat bagaimana Evolty bekerja</button></div><p data-hero-reveal className="mt-8 text-xs text-neutral-400">Untuk CPO, EPC, investor, mal, hotel, SPBU, dan operator parkir.</p></div><div data-hero-reveal className="relative overflow-hidden border border-white/15 bg-neutral-950/80 p-4 backdrop-blur-sm sm:p-5"><div className="relative flex items-center justify-between border-b border-white/15 pb-3 text-sm text-neutral-300"><span>Intelijen lokasi untuk investasi EV</span></div><div className="relative mt-3 h-[360px] sm:h-[400px]" role="img" aria-label="Animasi ASCII rotasi stasiun pengisian kendaraan listrik"><AsciiChargingStation /><div className="pointer-events-none absolute bottom-4 left-4 max-w-[200px] border-l border-emerald-400/50 pl-3 text-xs leading-[1.45] text-neutral-300">Evolty menyusun gambaran yang dibutuhkan tim bisnis untuk bergerak lebih yakin.</div></div></div></div></div></section>

        <section data-reveal className="border-b bg-white"><div className="mx-auto grid max-w-[1440px] divide-y px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">{[{ value: "~80%", label: "pengisian terjadi hanya di 30% stasiun" }, { value: "2–26", label: "kWh per port per hari pada DCFC publik" }, { value: "Rp300–500jt", label: "estimasi investasi per charger" }].map((item) => <div key={item.value} className="py-6 sm:px-6 sm:first:pl-0"><p className="text-3xl font-semibold tracking-[-.05em] text-emerald-700 sm:text-4xl">{item.value}</p><p className="mt-2 max-w-[220px] text-sm leading-[1.4] text-muted-foreground">{item.label}</p></div>)}</div><div className="mx-auto max-w-[1440px] px-5 pb-5 text-[10px] text-muted-foreground lg:px-8">Sumber: Borlaug et al., MIT CEEPR, dan Republika.</div></section>

        <section id="solusi" data-reveal className="border-b bg-neutral-50 py-16 lg:py-24"><div className="mx-auto max-w-[1440px] px-5 lg:px-8"><div className="grid gap-10 border-b pb-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><SectionMeta>Keputusan sebelum pembangunan</SectionMeta><h2 className="mt-5 max-w-[520px] text-[clamp(2.8rem,5.2vw,5.4rem)] font-semibold leading-[.9] tracking-[-.065em]">Ketahui ekonominya sebelum membangun.</h2></div><p className="max-w-[540px] text-lg leading-[1.55] text-muted-foreground">Evolty mengubah data lokasi menjadi keputusan investasi yang dapat dipertanggungjawabkan. Rancang kapasitas jaringan, bandingkan kandidat, dan evaluasi risiko proyek sebelum modal dikunci.</p></div><div className="grid divide-y lg:grid-cols-3 lg:divide-x lg:divide-y-0">{capabilities.map((capability, index) => { const Icon = capability.icon; const signals = ["Trafik · durasi singgah", "Charger · tarif · jaringan", "Pendapatan · payback"]; return <article key={capability.title} className="group relative overflow-hidden p-6 first:pl-6 lg:min-h-[320px] lg:p-8 lg:first:pl-0"><div className="absolute inset-x-0 top-0 h-px bg-emerald-700/20" /><span className="flex size-11 items-center justify-center border bg-white text-emerald-700"><Icon className="size-5" /></span><p className="mt-10 text-sm text-emerald-700">{signals[index]}</p><h3 className="mt-3 text-2xl font-semibold tracking-[-.045em]">{capability.title}</h3><p className="mt-3 max-w-[330px] leading-[1.5] text-muted-foreground">{capability.copy}</p></article> })}</div></div></section>

        <section id="cara-kerja" data-reveal className="border-b bg-white py-16 lg:py-24"><div className="mx-auto grid max-w-[1440px] gap-10 px-5 lg:grid-cols-[.6fr_1.4fr] lg:gap-16 lg:px-8"><div><SectionMeta>Dari alamat ke keputusan</SectionMeta><h2 className="mt-5 max-w-[430px] text-[clamp(2.7rem,4.8vw,4.8rem)] font-semibold leading-[.92] tracking-[-.065em]">Dari alamat ke keputusan investasi.</h2><p className="mt-6 max-w-[360px] leading-[1.55] text-muted-foreground">Satu model transparan untuk memetakan demand, menghitung utilisasi, dan mensimulasikan pendapatan.</p></div><div><div className="border-y">{[{ no: "I", title: "Hubungkan sinyal lokasi", desc: "Mulai dengan koordinat lokasi, lalu perluas model dengan data lalu lintas, adopsi EV, waktu singgah, dan fasilitas sekitar." }, { no: "II", title: "Modelkan permintaan", desc: "Evolty menyusun demand score dan estimasi utilisasi untuk setiap kandidat lokasi di portofolio." }, { no: "III", title: "Simulasikan ROI", desc: "Bandingkan pendapatan, biaya energi, dan payback period untuk memilih lokasi yang paling masuk akal." }].map((step) => <div key={step.no} className="grid gap-4 border-b py-6 last:border-0 sm:grid-cols-[58px_1fr_auto] sm:items-start sm:py-8"><span className="text-xs font-medium text-emerald-700">{step.no}</span><div><h3 className="text-2xl font-semibold tracking-[-.04em]">{step.title}</h3><p className="mt-2 max-w-[490px] leading-[1.5] text-muted-foreground">{step.desc}</p></div><span className="grid size-9 place-items-center border text-emerald-700"><RiArrowRightUpLine className="size-4" /></span></div>)}</div><CandidateSnapshot /></div></div></section>

        <section id="pasar" data-reveal className="border-b bg-neutral-950 py-16 text-white lg:py-24"><div className="mx-auto max-w-[1440px] px-5 lg:px-8"><div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]"><div><SectionMeta dark>Perubahan pasar</SectionMeta><h2 className="mt-5 max-w-[540px] text-[clamp(2.8rem,5vw,5rem)] font-semibold leading-[.9] tracking-[-.065em]">Infrastruktur bergerak cepat. Lokasi perlu lebih cerdas.</h2><p className="mt-6 max-w-[420px] text-lg leading-[1.55] text-neutral-300">Pada Q2 2025, penetrasi EV di pasar mobil penumpang Indonesia mencapai 15,2% dan stok EV nasional telah melampaui 100.000 unit.</p><p className="mt-5 text-[10px] text-neutral-500">Sumber: ICCT Electric Vehicle Market in Indonesia.</p></div><div className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2"><div className="bg-neutral-950 p-6 sm:p-8"><RiFlashlightLine className="size-6 text-emerald-400" /><p className="mt-10 text-5xl font-semibold tracking-[-.07em] text-emerald-400">15.2%</p><p className="mt-2 text-sm text-neutral-400">penetrasi EV pasar mobil penumpang Indonesia pada Q2 2025</p></div><div className="bg-neutral-950 p-6 sm:p-8"><RiChargingPile2Line className="size-6 text-emerald-400" /><p className="mt-10 text-5xl font-semibold tracking-[-.07em] text-emerald-400">100K+</p><p className="mt-2 text-sm text-neutral-400">stok EV nasional pada Q2 2025</p></div><div className="col-span-full bg-neutral-900 p-6 sm:p-8"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-neutral-400">Dibangun untuk</p><h3 className="mt-2 text-2xl font-semibold tracking-[-.045em]">CPO, EPC, dan lokasi komersial</h3></div><div className="flex flex-wrap gap-2"><LightPill>Charge point operators</LightPill><LightPill>EPC companies</LightPill><LightPill>Retail & hospitality</LightPill></div></div></div></div></div></div></section>

        <section id="harga" data-reveal className="border-b bg-white py-16 lg:py-24"><div className="mx-auto max-w-[1440px] px-5 lg:px-8"><div className="flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end"><div><SectionMeta>Akses pemodelan infrastruktur</SectionMeta><h2 className="mt-5 text-[clamp(2.7rem,4.8vw,4.8rem)] font-semibold leading-[.9] tracking-[-.065em]">Mulai dengan keputusan yang lebih baik.</h2></div></div><div className="mt-8 grid gap-4 lg:grid-cols-2"><article className="border bg-white p-6 lg:p-8"><p className="font-mono text-xs text-muted-foreground">01 / SCREENING</p><div className="mt-7 flex items-end justify-between gap-4"><h3 className="text-3xl font-semibold tracking-[-.055em]">Penyaringan kandidat</h3><p className="text-2xl font-semibold tracking-[-.05em]">Gratis</p></div><p className="mt-4 max-w-[390px] text-muted-foreground">Untuk menguji satu portofolio dan melihat kelayakan awal lokasi.</p><div className="mt-7 border-t border-dashed pt-5"><p className="text-sm text-emerald-700">Hingga 5 lokasi · akses 7 hari</p><div className="mt-5 space-y-3 text-sm">{["Benchmark utilisasi dan pendapatan", "Insight ROI di tingkat lokasi", "Ringkasan risiko investasi"].map((item) => <p key={item} className="flex gap-2"><RiCheckboxCircleFill className="mt-0.5 size-4 shrink-0 text-emerald-700" />{item}</p>)}</div></div><Button onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })} variant="outline" className="mt-8 h-11 w-full rounded-none">Masuk waitinglist</Button></article><article className="relative overflow-hidden border border-emerald-700 bg-emerald-700 p-6 text-white lg:p-8"><div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)] [background-size:32px_32px]" /><div className="relative"><div className="flex items-center justify-between gap-4"><p className="font-mono text-xs text-emerald-100">02 / PORTFOLIO</p><span className="border border-emerald-100/60 px-2 py-1 text-[10px] font-medium uppercase tracking-[.1em] text-emerald-50">Paket unggulan</span></div><div className="mt-7 flex flex-wrap items-end justify-between gap-4"><h3 className="max-w-[250px] text-3xl font-semibold tracking-[-.055em]">Pemodelan portofolio</h3><p className="text-4xl font-semibold tracking-[-.065em]">US$299
          {/* <span className="ml-1 text-base font-normal text-emerald-100">/bulan</span> */}
        </p></div><p className="mt-4 max-w-[410px] text-emerald-50">Untuk tim yang memetakan kapasitas, demand, dan ROI lintas kandidat site.</p><div className="mt-7 border-t border-dashed border-emerald-100/60 pt-5"><p className="text-sm font-medium text-white">Hingga 40 lokasi · pro forma ekspor</p><div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">{["Simulasi ROI dan tarif energi", "Pembandingan risiko antar lokasi", "Analisis utilisasi portofolio", "Skenario kapasitas dan tarif"].map((item) => <p key={item} className="flex gap-2 text-emerald-50"><RiCheckboxCircleFill className="mt-0.5 size-4 shrink-0 text-white" />{item}</p>)}</div></div><Button onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })} className="mt-8 h-11 w-full rounded-none bg-white text-emerald-800 hover:bg-emerald-50">Minta akses pilot <RiArrowRightUpLine className="ml-2 size-4" /></Button></div></article></div></div></section>

        <section id="cta" data-reveal className="relative isolate overflow-hidden border-b bg-neutral-950 py-16 text-white lg:py-24"><img src="/assets/images/evolty-station-cta.webp" alt="A modern EV charging hub prepared for site evaluation" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,10,10,.96),rgba(10,10,10,.85),rgba(10,10,10,.4))]" /><div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 lg:grid-cols-[1fr_.72fr] lg:items-center lg:px-8"><div><SectionMeta dark>Akses awal Evolty</SectionMeta><h2 className="mt-6 max-w-[720px] text-[clamp(3.1rem,6.4vw,6.4rem)] font-semibold leading-[.87] tracking-[-.075em]">Bawa satu alamat. Mulai dengan jawaban yang lebih jelas.</h2><p className="mt-7 max-w-[520px] text-lg leading-[1.55] text-neutral-300">Masuk waitinglist untuk mendapatkan akses awal ke Evolty dan mulai memodelkan lokasi, utilisasi, serta return sebelum pembangunan dimulai.</p><div className="mt-8 grid max-w-[520px] grid-cols-3 divide-x divide-white/20 border-y border-white/20"><div className="py-3 pr-3"><p className="text-xs text-neutral-500">Sinyal lokasi</p><p className="mt-1 text-sm text-emerald-300">Trafik</p></div><div className="px-3 py-3"><p className="text-xs text-neutral-500">Kelayakan</p><p className="mt-1 text-sm text-emerald-300">Utilisasi</p></div><div className="pl-3 py-3"><p className="text-xs text-neutral-500">Keputusan</p><p className="mt-1 text-sm text-emerald-300">ROI</p></div></div></div><div className="border border-white/25 bg-neutral-950/90 p-5 backdrop-blur sm:p-7">{waitlisted ? <div className="border border-emerald-400/40 bg-emerald-400/10 p-5 text-center"><RiCheckboxCircleFill className="mx-auto size-7 text-emerald-300" /><p className="mt-3 text-lg font-semibold text-emerald-100">Anda sudah masuk waitinglist.</p><p className="mt-2 text-sm leading-[1.5] text-emerald-200/75">Tim Evolty akan menghubungi Anda saat akses awal tersedia.</p></div> : <form onSubmit={submitWaitlist}><RiMailLine className="size-6 text-emerald-300" /><h3 className="mt-5 text-3xl font-semibold tracking-[-.055em]">Dapatkan akses pertama.</h3><p className="mt-3 text-sm leading-[1.5] text-neutral-300">Masukkan email kerja untuk mendapat kabar peluncuran dan akses pilot Evolty.</p><label htmlFor="waitlist-email" className="mt-7 block text-sm text-neutral-200">Email kerja</label><div className="mt-2 flex gap-2"><input id="waitlist-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@perusahaan.com" className="h-12 min-w-0 flex-1 border border-white/25 bg-white px-4 text-sm text-neutral-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-emerald-400" required />
          <Button type="submit" className="h-12 rounded-none bg-emerald-600 px-4 text-white hover:bg-emerald-500">
            {loading ? <><Spinner data-icon="inline-start" />Loading... </> : <>Daftar<RiArrowRightUpLine className="ml-1.5 size-4" /> </>}
          </Button>
        </div><p className="mt-3 text-xs text-neutral-500">Kami hanya menggunakan email ini untuk akses awal Evolty.</p></form>}</div></div></section>
      </main>

      <footer className="bg-white"><div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-8"><div className="grid gap-10 md:grid-cols-[1.3fr_.7fr_.7fr_.7fr]"><div><a className="inline-flex" href="#top"><img src="/assets/images/evolty-logo-dark.webp" alt="Evolty" className="h-10 w-auto max-w-[170px] object-contain object-left" /></a><p className="mt-5 max-w-[260px] text-sm leading-[1.5] text-muted-foreground">Prediksi dan performa lebih cerdas untuk pengisian daya kendaraan listrik.</p></div><div><p className="text-sm text-muted-foreground">Platform</p><div className="mt-4 flex flex-col gap-2 text-sm"><a href="#solusi">Solusi</a><a href="#cara-kerja">Cara kerja</a><a href="#harga">Harga</a></div></div><div><p className="text-sm text-muted-foreground">Untuk</p><div className="mt-4 flex flex-col gap-2 text-sm"><span>CPO</span><span>EPC</span><span>Commercial</span></div></div><div><p className="text-sm text-muted-foreground">Kantor</p><address className="mt-4 max-w-[250px] text-sm leading-[1.5] not-italic">Jl. Telekomunikasi No.1, Sukapura, Kec. Dayeuhkolot, Kabupaten Bandung, Jawa Barat 40257</address></div></div><div className="mt-12 flex flex-col gap-2 border-t pt-5 text-[10px] text-muted-foreground sm:flex-row sm:justify-between"><span>© 2026 Evolty. All rights reserved.</span><span className="flex items-center gap-1.5"><span className="size-1.5 bg-emerald-600" /> Location intelligence for EV infrastructure</span></div></div></footer>

      {/* {tasks?.map(({ _id, text }) => (
        <div key={_id}>{text}</div>
      ))} */}


    </div>
  )
}
