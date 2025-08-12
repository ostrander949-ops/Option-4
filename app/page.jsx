'use client';

import * as React from "react";
import { motion } from "framer-motion";
import {
  Phone, Mail, MapPin, ArrowRight, TrendingUp, Users, CalendarCheck2,
  Check, PlayCircle, BookOpen, ClipboardList, Rocket, Star
} from "lucide-react";

export default function Page() {
  return <DiscoveryScienceInline />;
}

function useViewport() {
  const [w, setW] = React.useState(typeof window !== "undefined" ? window.innerWidth : 1440);
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onR = () => setW(window.innerWidth);
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);
  return { width: w };
}

const styles = {
  tokens: {
    ink: "#0f172a",
    muted: "#64748b",
    line: "#e2e8f0",
    bg: "#ffffff",
    bgAlt: "#f8fafc",
    primary: "#0b1220",
  },
  root: {
    color: "#0f172a",
    background: "#fff",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Noto Sans", "Apple Color Emoji","Segoe UI Emoji"',
  },
  container: { maxWidth: 1120, margin: "0 auto", padding: "0 20px" },
  row: { display: "flex", alignItems: "center" },
  rowSpace: { display: "flex", alignItems: "center", justifyContent: "space-between" },

  topbar: { background: "#0b1220", color: "#fff", fontSize: 12, padding: "8px 0" },
  logo: { fontSize: 20, color: "#0f172a", textDecoration: "none" },
  nav: { display: "flex", alignItems: "center" },
  navLink: { color: "#0f172a", textDecoration: "none", marginRight: 20, fontSize: 14 },

  hero: {
    background:
      "linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)",
    padding: "56px 0",
  },
  heroArt: {
    width: "100%",
    aspectRatio: "4 / 3",
    borderRadius: 22,
    background:
      "radial-gradient(ellipse at top, #e2e8f0, #f8fafc 40%, #ffffff)",
    boxShadow: "0 10px 30px rgba(2,6,23,0.08)",
  },

  h1: { fontSize: "clamp(34px, 4.4vw, 48px)", lineHeight: 1.1, fontWeight: 800, margin: 0 },
  h2: { fontSize: "clamp(26px, 3.5vw, 36px)", lineHeight: 1.15, fontWeight: 800, margin: "0 0 6px 0" },
  h3: { fontSize: 16, fontWeight: 700, margin: 0 },
  lead: { marginTop: 10, fontSize: 18, color: "#64748b" },
  mutedText: { color: "#64748b", margin: "6px 0 0 0" },

  btn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 14px",
    borderRadius: 16,
    border: "1px solid #e2e8f0",
    textDecoration: "none",
    color: "#0f172a",
    background: "#fff",
    fontSize: 14,
  },
  btnPrimary: {
    background: "#0b1220",
    color: "#fff",
    borderColor: "#0b1220",
    boxShadow: "0 4px 14px rgba(15, 23, 42, .15)",
  },
  btnGhost: {
    background: "#fff",
    color: "#0f172a",
  },

  section: { padding: "56px 0" },
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 4px 14px rgba(2,6,23,0.04)",
  },
  priceNum: { fontSize: 32, fontWeight: 800, margin: "6px 0" },
  badge: {
    position: "absolute",
    left: 16,
    top: -10,
    background: "#f59e0b",
    color: "#fff",
    fontSize: 12,
    padding: "4px 8px",
    borderRadius: 999,
    boxShadow: "0 4px 12px rgba(245,158,11,.3)",
  },

  boxArt: {
    width: "100%",
    aspectRatio: "4 / 3",
    borderRadius: 20,
    background: "#fff",
    border: "1px solid #e2e8f0",
    boxShadow: "0 8px 28px rgba(2,6,23,0.06)",
  },

  input: { width: "100%", border: "1px solid #e2e8f0", borderRadius: 14, padding: "12px 14px", fontSize: 14 },
  textarea: { width: "100%", border: "1px solid #e2e8f0", borderRadius: 14, padding: "12px 14px", fontSize: 14, minHeight: 120, resize: "vertical" },

  footTitle: { fontWeight: 700, marginBottom: 8 },
};

function DiscoveryScienceInline() {
  const vp = useViewport();
  const isMd = vp.width <= 1024;
  const isSm = vp.width <= 740;
  const C = styles;

  return (
    <div style={C.root}>
      {/* Top bar */}
      <div style={C.topbar}>
        <div style={{...C.container, ...C.rowSpace}}>
          <div style={{...C.row, gap: 8, color: "#fff"}}><Phone size={16}/> <span>(619) 913-2026</span></div>
          {!isSm && <div style={{...C.row, gap: 8, color: "#fff"}}><Mail size={16}/> <span>hello@discovery-science.com</span></div>}
        </div>
      </div>

      {/* Header */}
      <div style={{ position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(8px)", background: "rgba(255,255,255,.9)", borderBottom: `1px solid #e2e8f0` }}>
        <div style={{...C.container, ...C.rowSpace, padding: "12px 20px"}}>
          <a href="#home" style={C.logo}><strong>Discovery</strong> <span style={{ color: "#64748b", fontWeight: 600 }}>Science</span></a>
          {!isMd && (
            <nav style={C.nav}>
              {[["Program","#program"],["FLOW Method","#method"],["Pricing","#pricing"],["Consulting","#consulting"],["FAQ","#faq"],["Contact","#contact"]].map(([label, href]) => (
                <a key={label} href={href} style={C.navLink}>{label}</a>
              ))}
            </nav>
          )}
          <a href="#enroll" style={{...C.btn, ...C.btnPrimary}}>
            Secure My Spot <ArrowRight size={16}/>
          </a>
        </div>
      </div>

      {/* Hero */}
      <section id="home" style={C.hero}>
        <div style={{...C.container, display: "grid", gridTemplateColumns: isMd ? "1fr" : "1fr 1fr", gap: 32}}>
          <div>
            <motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.45}} style={C.h1}>
              Grow referrals in <span style={{ color: "#64748b" }}>one month</span>.
            </motion.h1>
            <p style={C.lead}>
              Transformative training for liaisons in hospice, home health, and home care. Practical steps. Lasting change.
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:12 }}>
              <Pill icon={<TrendingUp size={16}/>} bg="#eefdf5" border="#d1fae5" color="#065f46">Pipeline clarity</Pill>
              <Pill icon={<Users size={16}/>} bg="#eef2ff" border="#e0e7ff" color="#3730a3">Referral relationships</Pill>
              <Pill icon={<CalendarCheck2 size={16}/>} bg="#fff1f2" border="#ffe4e6" color="#9f1239">Follow-up discipline</Pill>
            </div>
            <div style={{ display:"flex", gap:12, marginTop:20, flexWrap:"wrap" }}>
              <a href="#enroll" style={{...C.btn, ...C.btnPrimary, padding:"12px 18px"}}>
                Start FLOW Training <ArrowRight size={18}/>
              </a>
              <a href="#method" style={{...C.btn, ...C.btnGhost, padding:"12px 18px"}}>See the Method</a>
            </div>
          </div>
          <div><div style={C.heroArt}/></div>
        </div>
      </section>

      {/* Value Props */}
      <section style={{ padding:"48px 0", borderTop:"1px solid #e2e8f0" }}>
        <div style={{...C.container, display:"grid", gap:20, gridTemplateColumns: isMd ? (isSm ? "1fr" : "1fr 1fr") : "repeat(4,1fr)"}}>
          <ValueCard icon={<Rocket size={22}/>} title="Quick wins in 30 days" desc="One-month cohort with four focused sessions: F–L–O–W."/>
          <ValueCard icon={<ClipboardList size={22}/>} title="Real-world tools" desc="Target maps, pre-call sheets, role plays, and follow-up cadences."/>
          <ValueCard icon={<Users size={22}/>} title="Built for healthcare" desc="Designed for hospice, home health, and home care liaison realities."/>
          <ValueCard icon={<TrendingUp size={22}/>} title="Data-driven" desc="Territory plans, route design, and activity-to-admission math."/>
        </div>
      </section>

      {/* Program */}
      <SectionProgram isMd={isMd} styles={styles}/>

      {/* FLOW */}
      <SectionFlow isMd={isMd} isSm={isSm} styles={styles}/>

      {/* Pricing */}
      <SectionPricing isMd={isMd} isSm={isSm} styles={styles}/>

      {/* Consulting */}
      <SectionConsulting isMd={isMd} styles={styles}/>

      {/* Testimonials */}
      <SectionTestimonials isMd={isMd} isSm={isSm} styles={styles}/>

      {/* FAQ */}
      <SectionFAQ isMd={isMd} styles={styles}/>

      {/* Contact */}
      <SectionContact isMd={isMd} styles={styles}/>

      {/* Footer */}
      <Footer isMd={isMd} isSm={isSm} styles={styles}/>
    </div>
  );
}

function SectionProgram({ isMd, styles: C }){
  return (
    <section id="program" style={C.section}>
      <div style={C.container}>
        <div style={{ maxWidth: 620 }}>
          <h2 style={C.h2}>4-Week Training Program: Liaison Method</h2>
          <p style={C.mutedText}>Build your outreach power—one week at a time. Four courses. Real outcomes. Field-ready tools.</p>
        </div>
        <div style={{ display:"grid", gap:20, gridTemplateColumns: isMd ? "1fr" : "1fr 1fr", marginTop:24 }}>
          <BulletCard title="Week 1: In-Person Kickoff — What Good Looks Like" bullets={[
            "Cross-cultural empathy and clarity","Five rules for timely follow-up","Scripts for differentiation","Durable, multi-cultural relationships"
          ]}/>
          <BulletCard title="Week 2: Territory Management" bullets={[
            "Route plans and visit rhythms","A/B focus by account tiering","Blocking time for conversions","Activity → admission ratios"
          ]}/>
          <BulletCard title="Week 3: Process & Playbooks" bullets={[
            "Pre-call planning templates","Narratives that lower resistance","SOPs for referral events","Meeting cadence that sticks"
          ]}/>
          <BulletCard title="Week 4: Roleplay Masterclass — Real Scenarios" bullets={[
            "Objections, crisis, compliance","Coached, recorded roleplays","Immediate feedback loops","Action plan for next 30 days"
          ]}/>
        </div>
        <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginTop:12 }}>
          <IconText icon={<PlayCircle size={16}/>}>4 virtual sessions: F–L–O–W</IconText>
          <IconText icon={<BookOpen size={16}/>}>Deliverables: target map, pre-call sheets, roleplay labs, follow-up cadence</IconText>
        </div>
      </div>
    </section>
  )
}

function SectionFlow({ isMd, isSm, styles: C }){
  return (
    <section id="method" style={{...C.section, background:"#f8fafc", borderTop:"1px solid #e2e8f0", borderBottom:"1px solid #e2e8f0"}}>
      <div style={C.container}>
        <h2 style={C.h2}>The FLOW Method</h2>
        <p style={{...C.mutedText, maxWidth: 820}}>A modern framework for hospice growth. Simple enough to follow under pressure, robust enough to scale across teams.</p>
        <div style={{ display:"grid", gap:20, gridTemplateColumns: isMd ? (isSm ? "1fr" : "1fr 1fr") : "repeat(4,1fr)", marginTop:24 }}>
          <FlowCard k="F" t="Find the Fit" d="Define ideal referrers, prioritize A/B accounts, and align messaging to clinical realities." />
          <FlowCard k="L" t="Listen to Understand" d="Use structured discovery and pre-call plans to surface barriers and lower resistance." />
          <FlowCard k="O" t="Offer a Solution" d="Present clear care pathways and differentiation without triggering compliance concerns." />
          <FlowCard k="W" t="Win with Follow-up" d="Cadenced, value-based touchpoints that convert interest into active referrals." />
        </div>
      </div>
    </section>
  )
}

function SectionPricing({ isMd, isSm, styles: C }){
  return (
    <section id="pricing" style={C.section}>
      <div style={{...C.container, textAlign:"center"}}>
        <h2 style={C.h2}>Simple. Transparent. Fair.</h2>
        <p style={C.mutedText}>Flat fee. One month. Everything included.</p>
      </div>
      <div style={{...C.container, display:"grid", gap:20, gridTemplateColumns: isMd ? (isSm ? "1fr" : "1fr 1fr") : "repeat(3,1fr)", marginTop:24}}>
        <PriceCard badge="Most Popular" title="Single Participant" price="$250" subtitle="One-month cohort • No contract" items={[
          "4 virtual sessions: F–L–O–W","All templates & tools","Community and office hours","Certificate of completion"
        ]}/>
        <PriceCard title="Private Coaching" price="$500/hr" subtitle="1:1 or teams of 4+" items={[
          "Roleplays & deal labs","Territory analytics","Custom playbooks & SOPs","Route plans and strategies"
        ]}/>
        <PriceCard title="Advanced Consulting" price="From $5,000" subtitle="Onboarding • Everboarding • Playbooks" items={[
          "New hire ramps","Leadership enablement","Market entry strategy","On-site workshops"
        ]}/>
      </div>
      <div id="enroll" style={{...C.container, textAlign:"center", marginTop:16}}>
        <a href="#contact" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"12px 18px", borderRadius:16, border:"1px solid #e2e8f0", textDecoration:"none", color:"#fff", background:"#0b1220" }}>
          Secure My Spot <ArrowRight size={18}/>
        </a>
      </div>
    </section>
  )
}

function SectionConsulting({ isMd, styles: C }){
  return (
    <section id="consulting" style={{...C.section, background:"#f8fafc", borderTop:"1px solid #e2e8f0", borderBottom:"1px solid #e2e8f0"}}>
      <div style={{...C.container, display:"grid", gap:28, gridTemplateColumns: isMd ? "1fr" : "1fr 1fr", alignItems:"center"}}>
        <div>
          <h2 style={C.h2}>Expert Consulting</h2>
          <p style={C.mutedText}>Personal guidance from professionals who understand hospice operations, referral dynamics, and compliant growth—so your team performs under real-world constraints.</p>
          <ul style={{ listStyle:"none", padding:0, margin:"14px 0 0 0" }}>
            {["Market & territory design","Playbooks and SOPs","Referral event strategy","Data & activity coaching"].map((li,i)=>(
              <li key={i} style={{ display:"flex", alignItems:"center", gap:8, margin:"8px 0" }}>
                <Check size={16}/> {li}
              </li>
            ))}
          </ul>
        </div>
        <div style={C.boxArt}/>
      </div>
    </section>
  )
}

function SectionTestimonials({ isMd, isSm, styles: C }){
  return (
    <section style={C.section}>
      <div style={C.container}>
        <h2 style={C.h2}>What leaders say</h2>
        <p style={C.mutedText}>Real outcomes from real teams (add logos/testimonials here).</p>
        <div style={{ display:"grid", gap:20, gridTemplateColumns: isMd ? (isSm ? "1fr" : "1fr 1fr") : "repeat(3,1fr)", marginTop:20 }}>
          {[1,2,3].map((i)=>(
            <div key={i} style={C.card}>
              <div style={{ display:"flex", gap:4 }}>
                {[...Array(5)].map((_,j)=><Star key={j} size={16} style={{ fill:"#f59e0b", color:"#f59e0b" }}/>)}
              </div>
              <p style={{ fontSize:14, color:"#0f172a", marginTop:8 }}>
                “Insert a concise testimonial highlighting measurable admissions growth and liaison confidence after 30 days.”
              </p>
              <p style={{ fontSize:12, color:"#64748b", marginTop:6 }}>— Name, Title, Organization</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionFAQ({ isMd, styles: C }){
  return (
    <section id="faq" style={{...C.section, background:"#f8fafc", borderTop:"1px solid #e2e8f0", borderBottom:"1px solid #e2e8f0"}}>
      <div style={C.container}>
        <h2 style={C.h2}>FAQ</h2>
        <div style={{ display:"grid", gap:20, gridTemplateColumns: isMd ? "1fr" : "1fr 1fr", marginTop:16 }}>
          <Faq q="Who is FLOW for?" a="Hospice, home health, and home care liaison teams and leaders who want repeatable referral growth."/>
          <Faq q="What’s the time commitment?" a="Four 75-minute sessions across one month, plus optional office hours and roleplay labs."/>
          <Faq q="Can we customize?" a="Yes—private cohorts and on-site workshops available for territories or enterprise teams."/>
          <Faq q="Do you provide materials?" a="Yes—templates, scripts, cadences, and territory planning tools are included."/>
        </div>
      </div>
    </section>
  )
}

function SectionContact({ isMd, styles: C }){
  return (
    <section id="contact" style={C.section}>
      <div style={{...C.container, display:"grid", gap:28, gridTemplateColumns: isMd ? "1fr" : "1fr 1fr"}}>
        <div>
          <h2 style={C.h2}>Ready to elevate your agency?</h2>
          <p style={C.mutedText}>Join FLOW training today and transform your team in just 30 days.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:6, marginTop:12 }}>
            <IconText icon={<Phone size={16}/>}> (619) 913-2026</IconText>
            <IconText icon={<Mail size={16}/>}> hello@discovery-science.com</IconText>
            <IconText icon={<MapPin size={16}/>}> La Jolla, CA</IconText>
          </div>
        </div>
        <form style={{...C.card, display:"grid", gap:10}}>
          <input placeholder="Full name" style={C.input}/>
          <input placeholder="Work email" style={C.input}/>
          <input placeholder="Company" style={C.input}/>
          <textarea placeholder="Tell us about your team and goals" style={C.textarea}/>
          <button style={{...C.btn, ...C.btnPrimary}}>Request Cohort Info <ArrowRight size={16}/></button>
        </form>
      </div>
    </section>
  )
}

function Footer({ isMd, isSm, styles: C }){
  return (
    <footer style={{ borderTop:"1px solid #e2e8f0", padding:"36px 0" }}>
      <div style={{...C.container, display:"grid", gap:28, gridTemplateColumns: isMd ? (isSm ? "1fr" : "1fr 1fr") : "repeat(4,1fr)"}}>
        <FootCol title="Program" items={[["Liaison Method","#program"],["FLOW Method","#method"],["Pricing","#pricing"],["Consulting","#consulting"]]}/>
        <FootCol title="Support" items={[["FAQ","#faq"],["Why Home Health","#"],["Privacy","#"],["Terms","#"]]}/>
        <FootCol title="Company" items={[["About","#"],["Contact","#contact"]]}/>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Enroll</div>
          <p style={{ fontSize:12, color:"#64748b", marginTop:6 }}>
            Flat fee: $250 per participant—one month, one price. No hidden charges. Everything included.
          </p>
          <a href="#enroll" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"10px 14px", borderRadius:16, border:"1px solid #e2e8f0", textDecoration:"none", color:"#fff", background:"#0b1220", marginTop:8 }}>
            Secure My Spot <ArrowRight size={16}/>
          </a>
        </div>
      </div>
      <div style={{...C.container, fontSize:12, color:"#64748b", marginTop:16}}>© {new Date().getFullYear()} Discovery Science. All rights reserved.</div>
    </footer>
  )
}

function Pill({ icon, children, bg, border, color }){
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:6, background:bg, color, border:`1px solid ${border}`, padding:"6px 10px", borderRadius:999, fontSize:13 }}>{icon}{children}</span>
  );
}
function ValueCard({ icon, title, desc }){
  return (
    <div style={styles.card}>
      <div>{icon}</div>
      <h3 style={styles.h3}>{title}</h3>
      <p style={{ fontSize:14, color:"#64748b", marginTop:6 }}>{desc}</p>
    </div>
  );
}
function BulletCard({ title, bullets }){
  return (
    <div style={styles.card}>
      <h3 style={styles.h3}>{title}</h3>
      <ul style={{ listStyle:"none", padding:0, margin:"12px 0 0 0" }}>
        {bullets.map((b,i)=>(<li key={i} style={{ display:"flex", alignItems:"flex-start", gap:8, margin:"8px 0" }}><Check size={16}/> <span style={{ fontSize:14 }}>{b}</span></li>))}
      </ul>
    </div>
  );
}
function IconText({ icon, children }){
  return (<div style={{ display:"flex", alignItems:"center", gap:8, fontSize:14, color:"#0f172a" }}>{icon}{children}</div>);
}
function FlowCard({ k, t, d }){
  return (
    <div style={styles.card}>
      <div style={{ fontSize:44, fontWeight:900, color:"#cbd5e1", lineHeight:1 }}>{k}</div>
      <div style={{ ...styles.h3, marginTop:6 }}>{t}</div>
      <p style={{ fontSize:14, color:"#64748b", marginTop:6 }}>{d}</p>
    </div>
  );
}
function PriceCard({ badge, title, price, subtitle, items }){
  return (
    <div style={{ ...styles.card, position: "relative" }}>
      {badge && <div style={styles.badge}>{badge}</div>}
      <div style={{ fontSize:12, color:"#64748b" }}>{title}</div>
      <div style={styles.priceNum}>{price}</div>
      <div style={{ fontSize:14, color:"#64748b" }}>{subtitle}</div>
      <ul style={{ listStyle:"none", padding:0, margin:"10px 0 0 0" }}>
        {items.map((it,i)=>(<li key={i} style={{ display:"flex", alignItems:"flex-start", gap:8, margin:"8px 0" }}><Check size={16}/> <span style={{ fontSize:14 }}>{it}</span></li>))}
      </ul>
      <a href="#contact" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"10px 14px", borderRadius:16, border:"1px solid #e2e8f0", textDecoration:"none", color:"#0f172a", background:"#fff", marginTop:8 }}>
        Talk to Us <ArrowRight size={16} />
      </a>
    </div>
  );
}
function Faq({ q, a }){
  return (
    <div style={styles.card}>
      <div style={styles.h3}>{q}</div>
      <div style={{ fontSize:14, color:"#64748b", marginTop:6 }}>{a}</div>
    </div>
  );
}
function FootCol({ title, items }){
  return (
    <div>
      <div style={{ fontWeight:700, marginBottom:8 }}>{title}</div>
      <ul style={{ listStyle:"none", padding:0, margin:0 }}>
        {items.map(([label, href])=> (<li key={label} style={{ margin:"8px 0" }}><a href={href} style={{ color:"#64748b", textDecoration:"none", fontSize:14 }}>{label}</a></li>))}
      </ul>
    </div>
  );
}
