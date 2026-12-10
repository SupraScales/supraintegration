import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PartnerApplicationForm } from "@/components/partner-application-form";

export const metadata: Metadata = {
  title: "Strategic Partners | Supra Integration",
  description:
    "Introduce business owners to Supra Integration. We audit the operation, design the system, and handle the implementation.",
  alternates: { canonical: "https://supraintegration.ai/partners" },
  openGraph: {
    title: "Strategic Partners | Supra Integration",
    description:
      "Bring the relationship. Supra maps the leaks, designs the system, and does the work.",
    url: "https://supraintegration.ai/partners",
    siteName: "Supra Integration",
    type: "website",
  },
};

const partnerTypes = [
  {
    id: "01",
    title: "Consultants + advisors",
    copy: "You already help owners make decisions and can see where weak follow-up, reporting, or operations are costing them.",
  },
  {
    id: "02",
    title: "Agencies + vendors",
    copy: "You generate demand or support the technology, but the client needs a connected system behind the work you deliver.",
  },
  {
    id: "03",
    title: "Operators + connectors",
    copy: "You know owners in home services, med spas, detailing, or other local businesses and recognize when the company has outgrown manual work.",
  },
];

const steps = [
  {
    id: "01",
    title: "Apply",
    copy: "Tell us what you do, who you work with, and the kind of business owners in your network.",
  },
  {
    id: "02",
    title: "Make the introduction",
    copy: "When an owner has missed leads, scattered follow-up, weak visibility, or too much work trapped in their head, connect us.",
  },
  {
    id: "03",
    title: "We do the work",
    copy: "We take the audit call, map the operation, recommend the first system to build, and handle deployment. You do not need to sell or implement it.",
  },
];

const questions = [
  {
    question: "Who can apply?",
    answer:
      "Consultants, agencies, software providers, accountants, operators, community leaders, and other people who have trusted relationships with US business owners.",
  },
  {
    question: "Do I need to sell Supra services?",
    answer:
      "No. Your job is to recognize a real operating problem and make a warm introduction. We handle the audit, recommendation, scope, and implementation conversation.",
  },
  {
    question: "What kind of business is a strong fit?",
    answer:
      "We work best with owner-operated US businesses that already generate revenue and are losing time or opportunities to missed calls, slow follow-up, manual quoting, disconnected tools, or unclear team ownership.",
  },
  {
    question: "What happens after I apply?",
    answer:
      "We review the fit and contact you directly. Before any introductions, we agree on how the working relationship, communication, and handoff should operate.",
  },
  {
    question: "Is every client given the same package?",
    answer:
      "No. We audit the current lead flow, team, software, bottlenecks, and owner-dependent work, then recommend the highest-impact system to build first.",
  },
];

export default function PartnersPage() {
  return (
    <div className="space-page partners-page">
      <Header />
      <main>
        <section className="partners-hero" aria-labelledby="partners-title">
          <div className="partners-shell partners-hero-grid">
            <div className="partners-hero-copy">
              <p className="space-eyebrow"><span /> Partner network / US businesses</p>
              <h1 id="partners-title">Bring the relationship. <span>We build<br />the system.</span></h1>
              <p>
                Introduce us to an owner whose leads, follow-up, reporting, or daily operations are breaking down. We take the audit call and do the work.
              </p>
              <a className="space-primary" href="#apply">Apply to partner <span aria-hidden>→</span></a>
            </div>

            <div className="partner-route" aria-label="Partner handoff: relationship, audit, system, operation">
              <p>Strategic partner route</p>
              <ol>
                <li><span>01</span><b>Relationship</b><small>You identify the fit</small></li>
                <li><span>02</span><b>Audit</b><small>We map the leaks</small></li>
                <li><span>03</span><b>System</b><small>We design + deploy</small></li>
                <li><span>04</span><b>Operate</b><small>The client gets visibility</small></li>
              </ol>
              <div className="partner-route-status"><i /> Handoff path / active</div>
            </div>
          </div>
        </section>

        <section className="partners-section" aria-labelledby="partner-fit-title">
          <div className="partners-shell">
            <div className="partners-section-heading">
              <p className="section-kicker"><span className="status-dot" /> Partner fit</p>
              <h2 id="partner-fit-title">Who makes a strong strategic partner</h2>
              <p>
                You do not need to become another salesperson. You need to know business owners, understand how they work, and recognize when the operation needs a better system.
              </p>
            </div>
            <div className="partner-type-grid">
              {partnerTypes.map((type) => (
                <article key={type.id}>
                  <span>{type.id}</span>
                  <h3>{type.title}</h3>
                  <p>{type.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="partners-section partner-process" aria-labelledby="partner-process-title">
          <div className="partners-shell">
            <div className="partners-section-heading">
              <p className="section-kicker"><span className="status-dot" /> Simple handoff</p>
              <h2 id="partner-process-title">You open the door. We carry the work.</h2>
            </div>
            <ol className="partner-steps">
              {steps.map((step) => (
                <li key={step.id}>
                  <span>{step.id}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="partners-section partner-client-fit" aria-labelledby="client-fit-title">
          <div className="partners-shell partner-client-fit-grid">
            <div>
              <p className="section-kicker"><span className="status-dot" /> Best introductions</p>
              <h2 id="client-fit-title">Know an owner carrying too much of the business?</h2>
            </div>
            <div className="partner-signal-list">
              <p><span>01</span> Leads wait too long for a response.</p>
              <p><span>02</span> Quotes and follow-ups depend on memory.</p>
              <p><span>03</span> The team uses disconnected tools and handoffs.</p>
              <p><span>04</span> The owner cannot see what is moving or stuck.</p>
              <p><span>05</span> Important work still lives in the owner&apos;s head.</p>
            </div>
          </div>
        </section>

        <section id="apply" className="partners-apply" aria-labelledby="partner-apply-title">
          <div className="partners-shell partners-apply-grid">
            <div className="partners-apply-copy">
              <p className="section-kicker"><span className="status-dot" /> Partner application</p>
              <h2 id="partner-apply-title">Start the conversation.</h2>
              <p>
                Tell us who you are, what you do, and the business owners you can help us reach. We will review the fit and contact you directly.
              </p>
              <div className="partner-apply-note">
                <span>What happens next</span>
                <p>Direct review → fit conversation → working agreement → first introduction</p>
              </div>
            </div>
            <PartnerApplicationForm />
          </div>
        </section>

        <section className="partners-section partner-faq" aria-labelledby="partner-faq-title">
          <div className="partners-shell partner-faq-grid">
            <div className="partners-section-heading">
              <p className="section-kicker"><span className="status-dot" /> Common questions</p>
              <h2 id="partner-faq-title">Clear before the first introduction.</h2>
            </div>
            <dl>
              {questions.map((item) => (
                <div key={item.question}>
                  <dt>{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
