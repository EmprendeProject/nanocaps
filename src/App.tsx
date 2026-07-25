import fotoPrincipal from './assets/fotos/gorras.jpeg'
import './App.css'

function App() {
  return (
    <main className="landing">
      {/* Header / Nav mínimo */}
      <header className="landing-header">
        <span className="brand">NanoCaps</span>
      </header>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-eyebrow">Distribución exclusiva</p>
          <h1 className="hero-title">
            Gorras de calidad,<br />
            <span className="highlight">directamente al mayor</span>
          </h1>
          <p className="hero-sub">
            Los mejores modelos disponibles en grandes volúmenes.
            Precios competitivos, entrega rápida y atención personalizada.
          </p>
          <a href="#contacto" className="cta-btn">
            Comprar al mayor
            <svg className="cta-arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>

        <div className="hero-image-wrapper">
          <div className="image-glow" />
          <img
            src={fotoPrincipal}
            alt="Gorras al mayor – foto principal"
            className="hero-image"
          />
        </div>
      </section>

      {/* Badge strip */}
      <div className="badge-strip">
        <span>✦ Envío a todo el país</span>
        <span>✦ Pedido mínimo flexible</span>
        <span>✦ Más de 200 modelos</span>
        <span>✦ Atención personalizada</span>
      </div>
    </main>
  )
}

export default App
