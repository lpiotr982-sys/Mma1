const btnStyle: React.CSSProperties = {
  background: "#fff",
  color: "#000",
  padding: "14px 28px",
  borderRadius: 10,
  textDecoration: "none",
  fontWeight: "bold",
};

export default function Home() {
  return (
    <main>
      <section style={{ padding: "80px 20px", textAlign: "center", background: "linear-gradient(#000,#111)" }}>
        <h1 style={{ fontSize: "48px", marginBottom: 20 }}>Piotr Lewandowski</h1>
        <p style={{ fontSize: "22px", color: "#bbb", maxWidth: 800, margin: "0 auto 40px" }}>
          Elite ADCC & No-Gi BJJ Coach in Galway. Train smarter. Fight better. Win more.
        </p>
        <a href="#contact" style={btnStyle}>
          Book Your First Session
        </a>
      </section>

      <section style={{ padding: "60px 20px", textAlign: "center", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{ fontSize: 32, marginBottom: 20 }}>About Piotr</h2>
        <p style={{ color: "#ccc", fontSize: 18, lineHeight: 1.6 }}>
          High-level grappling and combat sports coach based in Galway, Ireland.
          Multiple ADCC and BJJ podium finisher working with both professional
          fighters and ambitious amateurs.
        </p>
      </section>

      <section style={{ padding: "60px 20px", background: "#111" }}>
        <h2 style={{ textAlign: "center", fontSize: 32, marginBottom: 40 }}>
          Competitive Achievements
        </h2>

        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gap: 16 }}>
          {[
            "🥈 2× Silver Medalist – ADCC Central European Open (2022, 2023) – Pro +99 kg",
            "🥈 ADCC Polish Vice Champion (2023) – Pro +99 kg",
            "🥈 Polish Vice Champion – BJJ No-Gi (2020) – Brown Belt -97.5 kg",
            "🥈 Polish Vice Champion – EBI (2018, 2019) – Pro -99 kg",
          ].map((item, i) => (
            <div key={i} style={{ padding: 20, background: "#000", borderRadius: 12, border: "1px solid #222" }}>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: 32, marginBottom: 30 }}>Performance Stats</h2>
        <p style={{ fontSize: 20, color: "#ccc" }}>
          12 fights • 8 victories • 6 finishes • 5 under 120 seconds
        </p>
        <p style={{ marginTop: 10, color: "#888" }}>0 excuses. 100% learning.</p>
      </section>

      <section id="contact" style={{ padding: "80px 20px", textAlign: "center", background: "#111" }}>
        <h2 style={{ fontSize: 32, marginBottom: 20 }}>Train With Me in Galway</h2>
        <p style={{ color: "#ccc", marginBottom: 30 }}>
          Message me to book your first session.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="mailto:plewandowski6@gmail.com" style={btnStyle}>Email</a>
          <a href="https://wa.me/48505746314" style={btnStyle}>WhatsApp</a>
          <a href="https://instagram.com/plewandowskibjj" style={btnStyle}>Instagram</a>
        </div>
      </section>

      <footer style={{ textAlign: "center", padding: 30, color: "#666" }}>
        © {new Date().getFullYear()} Piotr Lewandowski. All rights reserved.
      </footer>
    </main>
  );
}
