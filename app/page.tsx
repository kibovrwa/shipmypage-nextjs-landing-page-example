const features = [
  {
    title: "Clean pipeline review",
    body: "See active deals, stalled accounts, next steps, and owner notes without digging through a heavy CRM workspace.",
  },
  {
    title: "Founder-friendly forecasting",
    body: "Turn lightweight deal updates into a practical weekly revenue view for early-stage sales teams.",
  },
  {
    title: "Fast handoff notes",
    body: "Capture the context behind a lead so sales, support, and success teams can stay aligned.",
  },
];

const proof = [
  "Built for small B2B teams",
  "No complex setup flow",
  "Weekly pipeline summary",
  "Exportable customer notes",
];

const faqs = [
  {
    q: "Who is Northstar CRM for?",
    a: "Northstar CRM is a fictional product for founders and small sales teams that need pipeline clarity without a complex enterprise CRM.",
  },
  {
    q: "Can this example be edited?",
    a: "Yes. The copy, sections, styling, metadata, sitemap, and robots file can all be edited directly in the source.",
  },
  {
    q: "Is this ShipMyPage source code?",
    a: "No. This is a sanitized public example that shows the shape of a simple exported Next.js landing page without exposing ShipMyPage internals.",
  },
];

function pageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Northstar CRM",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "A fictional CRM landing page example built as an editable Next.js source package.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export default function Page() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd()) }}
      />

      <section className="hero">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Northstar CRM home">
            <span className="brandMark" aria-hidden="true" />
            Northstar CRM
          </a>
          <div className="navLinks">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>
        </nav>

        <div className="heroGrid" id="top">
          <div className="heroCopy">
            <p className="eyebrow">Pipeline clarity for small sales teams</p>
            <h1>Know which deals need attention before the week slips away.</h1>
            <p className="heroText">
              Northstar CRM is a lightweight sales workspace for founders who need a clean pipeline,
              practical follow-up prompts, and a weekly revenue view without adopting a heavy CRM.
            </p>
            <div className="actions">
              <a className="button primary" href="#pricing">
                Start free
              </a>
              <a className="button secondary" href="#features">
                See features
              </a>
            </div>
          </div>

          <div className="productPanel" aria-label="Pipeline summary preview">
            <div className="panelHeader">
              <span>Weekly pipeline</span>
              <strong>$84,200</strong>
            </div>
            <div className="dealList">
              {["Ready for proposal", "Waiting on legal", "Needs founder follow-up"].map((deal, index) => (
                <div className="deal" key={deal}>
                  <span className="dealDot" />
                  <div>
                    <strong>{deal}</strong>
                    <p>{index + 2} accounts need review</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="sectionIntro">
          <p className="eyebrow">Focused workflow</p>
          <h2>Everything a small team needs to keep the pipeline honest.</h2>
        </div>
        <div className="cardGrid">
          {features.map((feature) => (
            <article className="card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="proofGrid">
          {proof.map((item) => (
            <div className="proofItem" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="section split" id="pricing">
        <div>
          <p className="eyebrow">Simple pricing</p>
          <h2>Start with the team you have now.</h2>
          <p className="muted">
            This example uses fictional pricing copy. Replace this section with your actual offer,
            plan limits, and call to action.
          </p>
        </div>
        <article className="pricingCard">
          <p className="plan">Starter</p>
          <strong>$19</strong>
          <span>per seat / month</span>
          <a className="button primary full" href="mailto:hello@example.com">
            Request access
          </a>
        </article>
      </section>

      <section className="section" id="faq">
        <div className="sectionIntro">
          <p className="eyebrow">Questions</p>
          <h2>Common buyer questions.</h2>
        </div>
        <div className="faqList">
          {faqs.map((item) => (
            <article className="faq" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>
          Example source package by{" "}
          <a href="https://shipmypage.com" rel="noopener noreferrer">
            ShipMyPage
          </a>
          . For related launch and marketing tools, visit{" "}
          <a href="https://shipmymark.com" rel="noopener noreferrer">
            ShipMyMark
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
