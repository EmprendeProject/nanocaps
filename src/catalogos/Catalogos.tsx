import logoNano from '../assets/LOGO NANO 2.png'
import fotoMayorista from '../assets/fotos/catalogo-mayorista.jpg'
import fotoDetal from '../assets/fotos/catalogo-detal.jpg'
import './Catalogos.css'

// Tipado para el pixel de Meta (fbq se inyecta vía catalogos/index.html)
declare function fbq(action: string, event: string, params?: Record<string, unknown>): void;

type Catalogo = {
  id: string
  /** Nombre corto que aparece en la barra superior de la tarjeta */
  nombre: string
  /** Texto grande de la portada */
  titulo: string
  /** Texto dentro de la etiqueta blanca de la portada */
  etiqueta: string
  emoji: string
  url: string
  foto: string
}

// Para agregar un catálogo nuevo, añade un objeto a esta lista.
const CATALOGOS: Catalogo[] = [
  {
    id: 'mayorista',
    nombre: 'Mayorista',
    titulo: 'CATÁLOGO',
    etiqueta: 'MAYORISTA',
    emoji: '📦',
    url: 'https://cataly.shop/nano-caps-mayorista',
    foto: fotoMayorista,
  },
  {
    id: 'detal',
    nombre: 'Al detal',
    titulo: 'CATÁLOGO',
    etiqueta: 'AL DETAL',
    emoji: '🧢',
    url: 'https://cataly.shop/nano-caps',
    foto: fotoDetal,
  },
]

function trackCatalogoClick(catalogo: Catalogo) {
  if (typeof fbq !== 'undefined') {
    fbq('track', 'ViewContent', {
      content_name: `Catálogo ${catalogo.nombre}`,
      content_category: 'Catálogo',
    });
    fbq('trackCustom', 'AbrirCatalogo', {
      catalogo: catalogo.id,
    });
  }
}

function Catalogos() {
  return (
    <main className="cat-page">
      <header className="cat-profile">
        <div className="cat-avatar">
          <img src={logoNano} alt="NanoCaps" />
        </div>
        <h1 className="cat-brand">NanoCaps</h1>
        <p className="cat-handle-text">@_nanocaps</p>
        <p className="cat-hint">Toca un catálogo para verlo 👇</p>
      </header>

      <section className="cat-grid" aria-label="Catálogos">
        {CATALOGOS.map((catalogo) => (
          <a
            key={catalogo.id}
            href={catalogo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="cat-card"
            id={`catalogo-${catalogo.id}`}
            aria-label={`Ver catálogo ${catalogo.nombre.toLowerCase()} (se abre en una pestaña nueva)`}
            onClick={() => trackCatalogoClick(catalogo)}
          >
            <div className="cat-card-bar">
              <span className="cat-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </span>
              <span className="cat-card-name">{catalogo.nombre}</span>
              <svg className="cat-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </div>

            <div className="cat-cover" aria-hidden="true">
              <span className="cat-cover-watermark">NANO</span>
              <span className="cat-cover-handle">@_nanocaps</span>
              <span className="cat-cover-title">{catalogo.titulo}</span>
              <span className="cat-cover-label">
                {catalogo.etiqueta}
                <span className="cat-cover-emoji">{catalogo.emoji}</span>
              </span>
              <div className="cat-cover-photo">
                <img src={catalogo.foto} alt="" />
              </div>
              <span className="cat-cover-fire">🔥</span>
            </div>
          </a>
        ))}
      </section>

      <footer className="cat-footer">© {new Date().getFullYear()} NanoCaps</footer>
    </main>
  )
}

export default Catalogos
