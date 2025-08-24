import Head from 'next/head'

export default function Industries(){
  const sectors = [
    {title:'Software & SaaS', points:['Founder-led demos','Expansion into new ICPs','Outbound to warm trials']},
    {title:'B2B Services', points:['Agencies & consultancies','IT & MSPs','Professional services']},
    {title:'Local Services (B2B)', points:['Commercial trades','Facilities & compliance','Logistics & fleet']},
  ];
  return (
    <>
      <Head><title>Industries — AutoBooked AI</title><meta name="description" content="Appointment setting for SaaS, B2B services, and local B2B." /></Head>
      <section className="container mt2 section">
        <h1 className="h1">Industries We Serve</h1>
        <p className="lead">Proven outbound that respects inboxes and books meetings for high-intent prospects.</p>
        <div className="grid3 mt1">
          {sectors.map(s=>(
            <div key={s.title} className="card deep">
              <h3 style={{margin:'0 0 .5rem 0'}}>{s.title}</h3>
              <ul className="checklist">
                {s.points.map((p,i)=>(<li key={i}>{p}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
