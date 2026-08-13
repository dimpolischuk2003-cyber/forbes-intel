import { creatives } from "@/data/mock";
import CreativeCard from "@/components/CreativeCard";
import { getDigitalSubscriptionCompetitors } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function Home() {
  const winners = creatives.filter((x) => x.status === "likely_winner");
  let dbCompetitors: Awaited<ReturnType<typeof getDigitalSubscriptionCompetitors>> = [];
  let dbConnected = false;

  try {
    dbCompetitors = await getDigitalSubscriptionCompetitors();
    dbConnected = true;
  } catch (error) {
    console.error("Supabase catalog load failed", error);
  }

  return (
    <>
      <div className="eyebrow">Forbes Intel / Digital Subscription</div>
      <h1 className="title">Competitive overview</h1>
      <div className="sub">
        Що конкуренти тестують, що залишають надовго і які можливості виникають для Forbes.
      </div>

      <div className="dbStatus">
        <span className={dbConnected ? "dbDot live" : "dbDot"} />
        {dbConnected
          ? `Live database · ${dbCompetitors.length} competitors loaded from Supabase`
          : "Database not connected · showing interface fallback"}
      </div>

      <div className="grid">
        <div className="card">
          Active competitors
          <div className="metric">{dbConnected ? dbCompetitors.length : "—"}</div>
          <div className="delta">
            {dbConnected ? "live from Supabase" : "waiting for database"}
          </div>
        </div>
        <div className="card">
          Creatives tracked
          <div className="metric">137</div>
          <div className="delta">+24 / 7 days</div>
        </div>
        <div className="card">
          Likely winners
          <div className="metric">{winners.length + 15}</div>
          <div className="delta">long-running signals</div>
        </div>
        <div className="card">
          Landing changes
          <div className="metric">4</div>
          <div className="delta">last 7 days</div>
        </div>
      </div>

      {dbConnected && (
        <section className="section">
          <div className="sectionHead">
            <h2>Tracked competitors</h2>
            <span className="pill">live catalog</span>
          </div>
          <div className="competitorStrip">
            {dbCompetitors.map((c) => (
              <div className="competitorChip" key={c.domain}>
                <b>{c.name}</b>
                <span>{c.domain}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="sectionHead">
          <h2>Likely winners</h2>
          <span className="pill">proxy signals, not ROAS</span>
        </div>
        <div className="creativeGrid">
          {winners.map((c) => (
            <CreativeCard c={c} key={c.id} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionHead">
          <h2>AI Opportunities</h2>
          <span className="pill">evidence-backed</span>
        </div>
        <div className="card opportunity">
          <div className="num">01</div>
          <div>
            <b>Trial-first communication is rising</b>
            <div className="meta">
              NV and other subscription players increasingly reduce the first-payment barrier. Forbes should test a short full-access hypothesis separately from discount-first communication.
            </div>
          </div>
          <button className="btn">Evidence · 17 ads</button>
        </div>
      </section>
    </>
  );
}
