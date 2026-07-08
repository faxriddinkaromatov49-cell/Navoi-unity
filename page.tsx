const stats = [
  { label: "Community", value: "Navoi Unity" },
  { label: "Status", value: "Online" },
  { label: "Platform", value: "Vercel" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="hero">
        <nav className="nav" aria-label="Main navigation">
          <strong>Navoi Unity</strong>
          <a href="mailto:faxriddinkaromatov49@gmail.com">Contact</a>
        </nav>

        <div className="heroContent">
          <p className="eyebrow">Community platform</p>
          <h1>Navoi Unity is live.</h1>
          <p className="lead">
            A clean starting point for the Navoi Unity website. The project is now connected to GitHub and ready for Vercel deployment.
          </p>
          <div className="actions">
            <a className="primary" href="#status">
              View status
            </a>
            <a className="secondary" href="https://github.com/faxriddinkaromatov49-cell/Navoi-unity">
              GitHub
            </a>
          </div>
        </div>
      </section>

      <section id="status" className="status" aria-label="Project status">
        {stats.map((item) => (
          <div className="stat" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </section>
    </main>
  );
}
