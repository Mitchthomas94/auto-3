import Head from 'next/head'

export default function Home(){
  return (
    <>
      <Head>
        <title>AutoBooked AI — Appointment Setting That Shows Up</title>
        <meta name="description" content="We handle respectful outbound and reply handling that fills your calendar. Human-in-the-loop, GDPR-aligned." />
      </Head>

      <section id="hero" className="container mt2 section">
        <h1 className="h1">Done‑for‑you appointment setting — more conversations, less faff.</h1>
        <p className="lead">We handle outreach and replies so you can focus on closing. Human‑approved responses, GDPR‑aligned, cancel anytime.</p>
        <div className="mt1">
          <a className="btn" href="/book">Start Your 15‑Day Free Trial</a>
          <a className="btn-outline" style={{marginLeft:'.5rem'}} href="/pricing">See Pricing</a>
        </div>
        <div className="trust-row subtle mt1">Trusted by founders and sales teams across the UK.</div>
      </section>
    </>
  )
}
