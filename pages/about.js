import Head from 'next/head'

export default function About(){
  return (
    <>
      <Head><title>About — AutoBooked AI</title><meta name="description" content="We build respectful outbound that books meetings and protects your brand." /></Head>
      <section className="container mt2 section">
        <h1 className="h1">About AutoBooked AI</h1>
        <p className="lead">We’re a small, focused team that mixes automation with human judgement to start conversations your buyers actually want.</p>
        <div className="grid3 mt1">
          <div className="card"><h3>Respect first</h3><p className="muted">No spam. No spray-and-pray. We personalise, ask permission, and give an easy out.</p></div>
          <div className="card"><h3>Human-in-the-loop</h3><p className="muted">AI drafts. A human approves sensitive replies and books meetings on your terms.</p></div>
          <div className="card"><h3>Results you can see</h3><p className="muted">Weekly summaries: conversations started, meetings booked, show-rate and learnings.</p></div>
        </div>
      </section>
    </>
  )
}
