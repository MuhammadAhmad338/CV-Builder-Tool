import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { ArrowRight, Check, Clock3, Download, FileCheck2, LayoutTemplate, LockKeyhole, PencilLine, Sparkles, Zap } from "lucide-react";

const features = [
  { icon: <FileCheck2 />, title: "Built for ATS", text: "Clean layouts and structure designed to pass applicant tracking systems." },
  { icon: <Zap />, title: "Real-time preview", text: "See every edit come to life instantly in a true-to-page preview." },
  { icon: <LayoutTemplate />, title: "Professional templates", text: "Choose from refined designs built for every stage of your career." },
  { icon: <Download />, title: "PDF ready", text: "Export a crisp, polished PDF that looks right on every device." },
  { icon: <LockKeyhole />, title: "Private by design", text: "Your data stays in your browser. No account or upload required." },
  { icon: <Clock3 />, title: "Ready in minutes", text: "Helpful structure makes it easy to build a strong CV, quickly." },
];

export default function Home() {
  return <main>
    <SiteHeader />
    <section className="hero"><h1>Create a CV that<br /><em>opens doors.</em></h1><p>Build a clean, ATS-friendly CV with professional templates, real-time editing, and instant PDF downloads.</p><div className="hero-actions"><Link href="/builder" className="button">Create my CV <ArrowRight size={17} /></Link><Link href="/templates" className="text-link">View templates <span>↗</span></Link></div><div className="trust"><span><span className="avatars">AM</span><span className="avatars peach">JS</span><span className="avatars green">KL</span></span><span><b>Built for ambitious people</b><small><Check size={13} /> Free. No sign-up needed.</small></span></div>
      <div className="hero-product"><div className="product-bar"><div className="mini-logo"><FileCheck2 size={15} /></div><span>Alex Morgan’s CV</span><span className="saved"><Check size={13} /> Saved</span><button>Download PDF</button></div><div className="product-body"><div className="fake-editor"><b>Personal details</b>{["Full name", "Job title", "Email", "Phone"].map((x, i) => <div className="fake-input" key={x}><small>{x}</small><span>{["Alex Morgan", "Senior Product Designer", "alex.morgan@example.com", "+1 415 555 0142"][i]}</span></div>)}</div><div className="fake-page"><small>ALEX MORGAN</small><h3>Senior Product Designer</h3><p>San Francisco, CA · alex.morgan@example.com · +1 415 555 0142</p><hr /><b>PROFILE</b><p>Product designer with 7+ years of experience turning complex problems into simple, intuitive digital experiences.</p><b>EXPERIENCE</b><h4>Senior Product Designer <span>2022 — PRESENT</span></h4><p>Northstar Labs · San Francisco, CA</p><ul><li>Led end-to-end design for the core analytics platform.</li><li>Built a cross-product design system used by five teams.</li></ul></div></div></div>
    </section>
    <section id="features" className="section"><div className="section-heading"><span>EVERYTHING YOU NEED</span><h2>A better CV, without the busywork.</h2><p>Thoughtful tools that help you focus on telling your story—not formatting it.</p></div><div className="feature-grid">{features.map(f => <article key={f.title}><i>{f.icon}</i><h3>{f.title}</h3><p>{f.text}</p></article>)}</div></section>
    <section className="workflow"><div><span className="kicker">HOW IT WORKS</span><h2>From blank page to<br />job-ready in three steps.</h2><p>No design skills, tutorials, or fiddly formatting. Just your experience, beautifully presented.</p><Link href="/builder" className="text-link strong">Start building for free <ArrowRight size={16} /></Link></div><ol><li><span>01</span><i><PencilLine /></i><div><h3>Add your experience</h3><p>Fill in your details with simple, guided sections.</p></div></li><li><span>02</span><i><LayoutTemplate /></i><div><h3>Choose your style</h3><p>Pick a professional template that feels like you.</p></div></li><li><span>03</span><i><Download /></i><div><h3>Download and apply</h3><p>Export your finished CV as a polished PDF.</p></div></li></ol></section>
    <section className="cta"><div className="eyebrow light"><Sparkles size={14} /> Your next chapter starts here</div><h2>Make your first impression count.</h2><p>Create a professional CV you’ll feel proud to send.</p><Link href="/builder" className="button white">Build my CV — it’s free <ArrowRight size={17} /></Link></section>
    <footer><div><span><b>Vita</b> — Build a CV that opens doors.</span><span><Link href="/templates">Templates</Link><Link href="/about">About</Link><Link href="/builder">Builder</Link></span></div><small>© 2026 Vita CV. Your data stays yours.</small></footer>
  </main>;
}
