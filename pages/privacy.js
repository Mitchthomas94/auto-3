import Head from 'next/head'

export default function Privacy(){
  return (
    <>
      <Head><title>Privacy Policy — AutoBooked AI</title><meta name="description" content="How we collect, use and protect your data." /></Head>
      <section className="container mt2 section">
        <h1 className="h1">Privacy Policy</h1>
        <div className="card">
          <h2>1. Who we are</h2>
          <p className="muted">AutoBooked AI (“we”, “us”) provides appointment‑setting services. Contact: hello@autobookedai.co.uk.</p>
          <h2>2. What we collect</h2>
          <p className="muted">Business contact details, communications, website analytics, and account data required to deliver the service.</p>
          <h2>3. How we use data</h2>
          <p className="muted">To provide the service, support, billing, analytics, and legal compliance. We do not sell personal data.</p>
          <h2>4. Lawful basis</h2>
          <p className="muted">Legitimate interests for B2B outreach, contract performance for customers, and consent where required.</p>
          <h2>5. Retention</h2>
          <p className="muted">We retain data only as long as necessary for the purposes above.</p>
          <h2>6. Your rights</h2>
          <p className="muted">Access, rectification, erasure, restriction, objection and portability. Email hello@autobookedai.co.uk.</p>
          <h2>7. Security</h2>
          <p className="muted">We apply technical and organisational measures to protect data.</p>
        </div>
      </section>
    </>
  )
}
