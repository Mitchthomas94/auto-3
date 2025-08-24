import Head from 'next/head'

export default function Terms(){
  return (
    <>
      <Head><title>Terms & Conditions — AutoBooked AI</title><meta name="description" content="The rules of engagement for using our services." /></Head>
      <section className="container mt2 section">
        <h1 className="h1">Terms & Conditions</h1>
        <div className="card">
          <h2>1. Services</h2>
          <p className="muted">We provide appointment‑setting and related outreach services as described on our website or order form.</p>
          <h2>2. Fees & billing</h2>
          <p className="muted">Fees are due in advance each month unless stated otherwise.</p>
          <h2>3. Customer obligations</h2>
          <p className="muted">Provide accurate information, access and timely feedback.</p>
          <h2>4. Acceptable use</h2>
          <p className="muted">No unlawful, misleading or harmful content. Respect opt‑outs and anti‑spam laws.</p>
          <h2>5. Liability</h2>
          <p className="muted">Our liability is limited to the fees paid in the prior 3 months, to the extent permitted by law.</p>
          <h2>6. Termination</h2>
          <p className="muted">Either party may terminate with notice per the order form. Some terms survive termination.</p>
          <h2>7. Governing law</h2>
          <p className="muted">England & Wales.</p>
        </div>
      </section>
    </>
  )
}
