import Image from "next/image";
import { Brand } from "../components/Brand";
import { CopyrightYear } from "../components/CopyrightYear";
import { Header } from "../components/Header";
import { EnquiryForm } from "../components/EnquiryForm";
import { ServiceIcon, type ServiceKind } from "../components/ServiceIcon";

const services: { kind: ServiceKind; title: string; body: string }[] = [
  { kind: "sourcing", title: "Data sourcing", body: "We look for businesses and institutions whose existing records could answer the buyer’s question." },
  { kind: "partnerships", title: "Institutional relationships", body: "We speak with the people who manage the records to understand what they hold, how complete it is, and what they can share." },
  { kind: "facilitation", title: "Introductions and licensing discussions", body: "When there’s a potential fit, we introduce the parties so they can discuss permitted uses, pricing, and license terms." },
];
const email = "hello@lapivus.com";
export default function Home() {
  return <div id="top">
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner wrap">
          <h1 id="hero-title">Helping international buyers find data in <span className="hero-place whitespace-nowrap">West Africa</span></h1>
          <p className="hero-intro">Lapivus helps international organizations find specialized datasets in emerging markets. Starting in West Africa, we build relationships with the businesses and institutions that hold this data and explore opportunities for responsible licensing.</p>
          <div className="hero-actions flex flex-wrap items-center">
            <a className="button primary" href="#contact">Explore a Partnership</a>
            <a className="hero-link" href="#what-we-do">What We Do</a>
          </div>
        </div>
      </section>
      <section id="what-we-do" className="services section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="services-title">How we find and assess potential sources</h2>
            <p>A buyer might need several years of records from a particular industry or region. That level of detail guides our search.</p>
          </div>
          <div className="service-grid grid md:grid-cols-3">
            {services.map(s => <article key={s.kind}><ServiceIcon kind={s.kind}/><h3>{s.title}</h3><p>{s.body}</p></article>)}
          </div>
        </div>
      </section>
      <section id="our-focus" className="focus section" aria-labelledby="focus-title">
        <div className="wrap focus-grid">
          <div className="region-map"><Image src="/regional-focus.svg" alt="Regional map highlighting Nigeria in West Africa." width={560} height={390} /></div>
          <div><h2 id="focus-title">Why we’re starting in West Africa</h2>
            <p>Nigeria is our starting point within West Africa. Many local organizations hold records that could interest buyers abroad, but those buyers may have no way to discover them.</p>
            <p>A conversation with the people who keep the records can reveal what a dataset covers, where it has gaps, and who can authorize its use. We’re building those relationships in West Africa, with plans to explore other emerging markets over time.</p>
          </div>
        </div>
      </section>
      <section id="who-we-work-with" className="audience section" aria-labelledby="audience-title">
        <div className="wrap">
          <h2 id="audience-title">Who we work with</h2>
          <div className="audience-grid grid md:grid-cols-2">
            <article><h3>For data buyers</h3><p>Tell us what you want to learn, which markets matter, and how you plan to use the data. We’ll help you explore potential sources and understand what access would involve.</p>
            <a className="text-link" href="#contact">Discuss Your Data Requirements</a></article>
            <article><h3>For data holders</h3><p>If your organization keeps records that others could use, we can help you explore who might license them and for what purpose. You decide which discussions to pursue.</p>
            <a className="text-link" href="#contact">Explore Data Partnerships</a></article>
          </div>
        </div>
      </section>
      <section className="approach section" aria-labelledby="approach-title"><div className="wrap approach-grid">
        <div><h2 id="approach-title">What to establish before licensing</h2></div>
        <div className="body-copy"><p>Can the records support the intended use? We work with the buyer and the data holder to clarify which fields are available, what period they cover, and whether any gaps affect the buyer’s plans.</p><p>Who can approve access? We ask the data holder about permissions, restrictions, and its own rules for sharing the records. Both sides can then decide whether to negotiate a license.</p></div>
      </div></section>
      <section id="contact" className="contact section" aria-labelledby="contact-title"><div className="wrap contact-grid">
        <div>
          <h2 id="contact-title">Talk to Lapivus</h2>
          <p>Looking for a dataset? Tell us what you need. If you’re considering licensing records your organization holds, a short description of what they cover is enough to start.</p>
          <a className="email" href={`mailto:${email}`}>{email}</a>
        </div>
        <EnquiryForm email={email} />
      </div></section>
    </main>
    <footer><div className="wrap flex flex-wrap items-center justify-between"><Brand/><span>© <CopyrightYear /> Lapivus</span><a href="#top" aria-label="Lapivus.com home">lapivus.com</a></div></footer>
  </div>;
}
