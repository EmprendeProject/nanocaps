import Perfil from './Perfil.tsx'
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
  /** Link externo (https://…) se abre en pestaña nueva; una ruta del sitio (/…) en la misma */
  url: string
  foto: string
  /** Contacto de WhatsApp que se muestra debajo del catálogo */
  whatsapp: {
    url: string
    /** Número tal como se muestra en pantalla */
    numero: string
  }
  /** Eventos personalizados del Meta Pixel: uno por botón, para ver en el
   *  Administrador de eventos exactamente cuál tocaron */
  eventos: {
    catalogo: string
    whatsapp: string
  }
}

// Para agregar un catálogo nuevo, añade un objeto a esta lista.
const CATALOGOS: Catalogo[] = [
  {
    id: 'mayorista',
    nombre: 'Mayorista',
    titulo: 'CATÁLOGO',
    etiqueta: 'MAYORISTA',
    emoji: '📦',
    url: '/mayorista/',
    foto: fotoMayorista,
    whatsapp: { url: 'https://wa.link/q0zi8b', numero: '+58 424 214 2678' },
    eventos: { catalogo: 'ClickCatalogoMayorista', whatsapp: 'ClickWhatsappMayorista' },
  },
  {
    id: 'detal',
    nombre: 'Al detal',
    titulo: 'CATÁLOGO',
    etiqueta: 'AL DETAL',
    emoji: '🧢',
    url: 'https://cataly.shop/nano-caps',
    foto: fotoDetal,
    whatsapp: { url: 'https://wa.link/8vgfge', numero: '+58 412 310 4486' },
    eventos: { catalogo: 'ClickCatalogoDetal', whatsapp: 'ClickWhatsappDetal' },
  },
]

const esExterno = (url: string) => /^https?:\/\//.test(url)

// Cada toque envía 2 eventos al pixel:
//  - uno estándar (ViewContent / Contact) para optimizar anuncios
//  - uno personalizado con el nombre del botón (ej. ClickWhatsappDetal)
function trackCatalogoClick(catalogo: Catalogo) {
  if (typeof fbq !== 'undefined') {
    fbq('track', 'ViewContent', {
      content_name: `Catálogo ${catalogo.nombre}`,
      content_category: 'Catálogo',
    });
    fbq('trackCustom', catalogo.eventos.catalogo, {
      catalogo: catalogo.id,
      boton: 'catalogo',
    });
  }
}

function trackWhatsappClick(catalogo: Catalogo) {
  if (typeof fbq !== 'undefined') {
    fbq('track', 'Contact', {
      content_name: `WhatsApp ${catalogo.nombre}`,
      content_category: 'WhatsApp',
    });
    fbq('trackCustom', catalogo.eventos.whatsapp, {
      catalogo: catalogo.id,
      boton: 'whatsapp',
    });
  }
}

function Catalogos() {
  return (
    <main className="cat-page">
      <Perfil hint="Toca un catálogo para verlo 👇" />

      <section className="cat-grid" aria-label="Catálogos">
        {CATALOGOS.map((catalogo) => (
          <div className="cat-item" key={catalogo.id}>
            <a
              href={catalogo.url}
              {...(esExterno(catalogo.url) && { target: '_blank', rel: 'noopener noreferrer' })}
              className="cat-card"
              id={`catalogo-${catalogo.id}`}
              aria-label={`Ver catálogo ${catalogo.nombre.toLowerCase()}${esExterno(catalogo.url) ? ' (se abre en una pestaña nueva)' : ''}`}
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

            <a
              href={catalogo.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cat-wa"
              id={`whatsapp-${catalogo.id}`}
              aria-label={`Escribir por WhatsApp (${catalogo.nombre.toLowerCase()}): ${catalogo.whatsapp.numero}`}
              onClick={() => trackWhatsappClick(catalogo)}
            >
              <svg className="cat-wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
              <span className="cat-wa-text">
                <span className="cat-wa-label">WhatsApp {catalogo.nombre.toLowerCase()}</span>
                <span className="cat-wa-num">{catalogo.whatsapp.numero}</span>
              </span>
            </a>
          </div>
        ))}
      </section>

      <footer className="cat-footer">© {new Date().getFullYear()} NanoCaps</footer>
    </main>
  )
}

export default Catalogos
