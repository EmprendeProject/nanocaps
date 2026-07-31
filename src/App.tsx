import fotoPrincipal from './assets/fotos/gorras.jpeg'
import logoNano from './assets/LOGO NANO 2.png'
import './App.css'

// Tipado para el pixel de Meta (fbq se inyecta vía index.html)
declare function fbq(action: string, event: string, params?: Record<string, unknown>): void;

function trackCtaClick() {
  if (typeof fbq !== 'undefined') {
    // Evento estándar de Meta: Lead
    fbq('track', 'Lead', {
      content_name: 'Grupo Mayoristas NanoCaps',
      content_category: 'WhatsApp Group',
      currency: 'USD',
    });
    // Evento personalizado para segmentar en el Ads Manager
    fbq('trackCustom', 'UnirseGrupoMayorista', {
      button_label: 'TOCA AQUÍ Y ÚNETE AL GRUPO',
      page_section: 'hero',
    });
  }
}

function App() {
  return (
    <main className="landing">
      {/* Header / Nav mínimo */}
      <header className="landing-header">
        <img src={logoNano} alt="NanoCaps logo" className="brand-logo" />
      </header>

      {/* Hero */}
      <section className="hero-section">
        <h1 className="hero-title">
          ÚNETE A NUESTRO GRUPO<br />
          <span className="highlight">SOLO SI ERES MAYORISTA 🚨👇🏻</span>
        </h1>

        <div className="hero-image-wrapper">
          <div className="image-glow" />
          <img
            src={fotoPrincipal}
            alt="Gorras al mayor – foto principal"
            className="hero-image"
          />
        </div>

        <a
          href="https://chat.whatsapp.com/FD0b25AOZaCB45UKfSCOMW?s=cl&p=i&ilr=0&amv=2"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn cta-btn--green"
          id="cta-unirse-grupo"
          onClick={trackCtaClick}
        >
          TOCA AQUÍ Y ÚNETE AL GRUPO
          <svg className="cta-arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </a>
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
