
export default function Home() {
  return (
    <main>
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          background: #07111f;
          color: white;
          font-family: Arial, sans-serif;
        }
        .container {
          max-width: 1100px;
          margin: auto;
          padding: 25px;
        }
        header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
        }
        .logo { font-size: 25px; font-weight: bold; }
        .logo span { color: #32d6a0; }
        .btn {
          background: #32d6a0;
          color: #07111f;
          padding: 13px 20px;
          border-radius: 9px;
          font-weight: bold;
          text-decoration: none;
          display: inline-block;
        }
        .hero {
          padding: 75px 0;
          text-align: center;
        }
        .hero h1 {
          font-size: clamp(38px, 7vw, 65px);
          margin-bottom: 20px;
        }
        .hero h1 span { color: #32d6a0; }
        .hero p {
          color: #aab8c9;
          font-size: 18px;
          line-height: 1.7;
          max-width: 650px;
          margin: 0 auto 30px;
        }
        .tag {
          color: #32d6a0;
          background: #12352f;
          padding: 9px 15px;
          border-radius: 30px;
          display: inline-block;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin: 35px 0;
        }
        .card {
          background: #111f30;
          border: 1px solid #24364a;
          padding: 25px;
          border-radius: 15px;
        }
        .card h3 { color: #32d6a0; }
        .card p { color: #aab8c9; line-height: 1.6; }
        .section-title {
          text-align: center;
          margin-top: 50px;
          font-size: 30px;
        }
        footer {
          text-align: center;
          color: #8493a5;
          padding: 35px 0;
          border-top: 1px solid #24364a;
          margin-top: 60px;
        }
      `}</style>

      <div className="container">
        <header>
          <div className="logo">
            Cleanova<span> AI</span>
          </div>
          <a href="mailto:contact@cleanova.ai" className="btn">
            Nous contacter
          </a>
        </header>

        <section className="hero">
          <div className="tag">
            ✨ La nouvelle génération du nettoyage
          </div>

          <h1>
            Le nettoyage devient
            <br />
            <span>intelligent.</span>
          </h1>

          <p>
            Cleanova AI est une plateforme intelligente
            qui simplifie la gestion des services de
            nettoyage grâce à la technologie et à
            l'intelligence artificielle.
          </p>

          <a href="#services" className="btn">
            Découvrir Cleanova AI →
          </a>
        </section>

        <h2 className="section-title" id="services">
          Nos solutions intelligentes
        </h2>

        <div className="grid">
          <div className="card">
            <h3>🤖 Intelligence artificielle</h3>
            <p>
              Des outils intelligents pour faciliter
              la gestion quotidienne du nettoyage.
            </p>
          </div>

          <div className="card">
            <h3>📅 Gestion des tâches</h3>
            <p>
              Organisez les missions et suivez
              les activités de votre équipe.
            </p>
          </div>

          <div className="card">
            <h3>📊 Tableau de bord</h3>
            <p>
              Retrouvez vos informations et
              gérez vos opérations au même endroit.
            </p>
          </div>

          <div className="card">
            <h3>🧹 Services de nettoyage</h3>
            <p>
              Une meilleure organisation des
              prestations et des interventions.
            </p>
          </div>
        </div>

        <section className="hero">
          <h2>Prêt pour un nettoyage plus intelligent ?</h2>
          <p>
            Bienvenue dans le futur de la gestion
            des services de nettoyage.
          </p>
          <a href="mailto:contact@cleanova.ai" className="btn">
            Commencer →
          </a>
        </section>

        <footer>
          © 2026 Cleanova AI. Tous droits réservés.
          <br />
          Intelligent Cleaning Management
        </footer>
      </div>
    </main>
  );
}
