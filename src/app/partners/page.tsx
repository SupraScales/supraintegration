import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PartnerApplicationForm } from "@/components/partner-application-form";

export const metadata: Metadata = {
  title: "Strategic Partners | Supra Integration",
  description:
    "Introduce business owners to Supra Integration and earn a 12% partner share when a referred business becomes a client.",
  alternates: { canonical: "https://supraintegration.ai/partners" },
  openGraph: {
    title: "Strategic Partners | Supra Integration",
    description:
      "Make the introduction. Supra takes the audit call, builds the system, and pays partners a 12% share when a referral signs.",
    url: "https://supraintegration.ai/partners",
    siteName: "Supra Integration",
    type: "website",
  },
};

const steps = [
  {
    title: "Make the connection",
    copy: "Start a group conversation or warm email with the business owner and Supra. That is all you need to do.",
  },
  {
    title: "We run the audit",
    copy: "We meet with the owner, map the current operation, and gather the information needed to define the right project.",
  },
  {
    title: "We review the scope",
    copy: "We walk through what will be connected, replaced, or automated, why it matters, and how the system can grow in stages.",
  },
  {
    title: "We deliver and pay",
    copy: "Supra handles the agreement, implementation, and client support. When the setup fee is collected, your partner share is paid.",
  },
];

const trustPoints = [
  {
    title: "We scope before we sell",
    copy: "The owner sees a clear recommendation and project scope before any build begins. No vague handoff and no mystery package.",
  },
  {
    title: "We protect the relationship",
    copy: "You are kept informed while Supra owns the audit, proposal, implementation, and ongoing client communication.",
  },
  {
    title: "We build around the business",
    copy: "Every system is mapped to the company's real lead flow, team responsibilities, software, and operating constraints.",
  },
  {
    title: "We keep humans in control",
    copy: "Automation handles repeatable work. Clear approvals, escalations, and human handoffs stay in place where judgment matters.",
  },
];

const questions = [
  {
    question: "Who can apply?",
    answer:
      "Consultants, agencies, advisors, software providers, operators, and anyone else with trusted relationships with US business owners.",
  },
  {
    question: "Do I need to sell anything?",
    answer:
      "No. You make a warm introduction. We handle the audit, recommendation, scope, and implementation conversation.",
  },
  {
    question: "How does the 12% partner share work?",
    answer:
      "When a business you refer signs with Supra, your partner share is 12% of that client's setup fee. We agree on the working details before your first introduction.",
  },
  {
    question: "What kind of business should I introduce?",
    answer:
      "An established US business losing opportunities or owner time to missed calls, slow follow-up, manual work, disconnected tools, or unclear team ownership.",
  },
];

export default function PartnersPage() {
  return (
    <div className="space-page partners-page">
      <Header />
      <main>
        <section className="partner-simple-hero" aria-labelledby="partners-title">
          <div className="partners-shell">
            <p className="space-eyebrow"><span /> Supra partner network</p>
            <h1 id="partners-title">Strategic <span>partners</span></h1>
            <p className="partner-simple-lead">
              Know business owners who need better systems? Make the introduction. We take the audit call, do the work, and pay you a 12% partner share when a referred business becomes a client.
            </p>
            <a className="space-primary" href="#apply">Apply to partner <span aria-hidden>→</span></a>
          </div>
        </section>

        <section className="partner-simple-section" aria-labelledby="partner-about-title">
          <div className="partners-shell">
            <h2 id="partner-about-title">Who a strategic partner is</h2>
            <div className="partner-simple-copy">
              <p>
                A strategic partner is a person or firm with trusted relationships with business owners. Consultants, agencies, advisors, software providers, and operators all fit.
              </p>
              <p>
                You bring the relationship. Supra audits the business, finds where revenue or time is being lost, and installs the systems that fix it.
              </p>
            </div>

            <ol className="partner-simple-steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>

            <div className="partner-share">
              <div>
                <span>Partner share</span>
                <strong>12%</strong>
              </div>
              <div>
                <h3>Earn when your introduction becomes a client</h3>
                <p>
                  When someone you introduce signs with Supra, your partner share is 12% of the setup fee. You make the introduction. We handle the sales process and the work.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="partner-simple-section partner-trust" aria-labelledby="partner-trust-title">
          <div className="partners-shell">
            <p className="space-eyebrow"><span /> Your reputation stays protected</p>
            <h2 id="partner-trust-title">Why trust Supra with your relationships?</h2>
            <p className="partner-trust-lead">
              A referral puts your name behind us. Our process is designed to give the owner clarity, keep you informed, and make Supra responsible for the work after the introduction.
            </p>
            <div className="partner-trust-grid">
              {trustPoints.map((point) => (
                <article key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="apply" className="partner-simple-apply" aria-labelledby="partner-apply-title">
          <div className="partners-shell partner-simple-apply-grid">
            <div>
              <h2 id="partner-apply-title">Apply to be a partner</h2>
              <p>Tell us who you are, what you do, and who you could introduce us to.</p>
            </div>
            <PartnerApplicationForm />
          </div>
        </section>

        <section className="partner-simple-section partner-simple-faq" aria-labelledby="partner-faq-title">
          <div className="partners-shell">
            <h2 id="partner-faq-title">Common questions</h2>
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
