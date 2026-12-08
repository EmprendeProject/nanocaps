import Perfil from '../catalogos/Perfil.tsx'
import '../catalogos/Catalogos.css'
import './Mayorista.css'

// Tipado para el pixel de Meta (fbq se inyecta vía mayorista/index.html)
declare function fbq(action: string, event: string, params?: Record<string, unknown>): void;

const URL_MAYORISTA = 'https://cataly.shop/nano-caps-mayorista'

// Portadas en src/assets/portadas/. Cada archivo se llama como el slug de su categoría
// (ej. "Top Quality Curva" -> top-quality-curva.jpg) y se asigna solo.
const PORTADAS = import.meta.glob<string>('../assets/portadas/*.jpg', { eager: true, import: 'default' })

type Categoria = {
  /** Nombre exacto de la categoría en Cataly */
  nombre: string
  /** Archivo de portada (sin .jpg) cuando no coincide con el slug, ej. una portada compartida */
  portada?: string
}

// Si una categoría no tiene portada, se muestra una tarjeta con su título.
const CATEGORIAS: Categoria[] = [
  { nombre: 'Alevate' },
  { nombre: 'Animales Gorin Bros' },
  { nombre: 'Bass Pro / Cat / John Deere' },
  { nombre: 'Beisbol Venezolano Triple A' },
  { nombre: 'Beisbolera Curva Triple A' },
  { nombre: 'Beisbolera Plana Triple A' },
  { nombre: 'Bélicas' },
  { nombre: 'California' },
  { nombre: 'Cerrada 7 (55.8 cm)', portada: 'cerradas' },
  { nombre: 'Cerrada 7 1/4 (57.7 cm)', portada: 'cerradas' },
  { nombre: 'Cerrada 7 1/8 (56.8 cm)', portada: 'cerradas' },
  { nombre: 'Cerrada 7 3/8 (58.7 cm)', portada: 'cerradas' },
  { nombre: 'Dama' },
  { nombre: 'Futboleras' },
  { nombre: 'Ganadería' },
  { nombre: 'Gorras de Niños' },
  { nombre: 'Human' },
  { nombre: 'Línea Económica' },
  { nombre: 'Mexicaps' },
  { nombre: 'Morrales Sprayground' },
  { nombre: 'Motera y Carro' },
  { nombre: 'Multimarca' },
  { nombre: 'NBA Triple A' },
  { nombre: 'Portagorras' },
  { nombre: 'PROMOS' },
  { nombre: 'Semicurva' },
  { nombre: 'Sombrero Y Viseras' },
  { nombre: 'Top Quality Curva' },
  { nombre: 'Top Quality Plana' },
  { nombre: 'Unicolor' },
  { nombre: 'Vzla y Beisbol LVBP TOP QUALITY' },
  { nombre: 'Venezuela Triple A', portada: 'venezuela' },
  { nombre: 'Westcol' },
]

// Mismo formato que usa cataly.shop para las categorías en la URL:
// "Cerrada 7 1/4 (57.7 cm)" -> "cerrada-7-1-4-57-7-cm"
function slugCategoria(nombre: string) {
  return nombre
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function trackCategoriaClick(nombre: string, slug: string) {
  if (typeof fbq !== 'undefined') {
    fbq('track', 'ViewContent', {
      content_name: `Mayorista – ${nombre}`,
      content_category: 'Catálogo mayorista',
    });
    fbq('trackCustom', 'AbrirCategoriaMayorista', {
      categoria: slug,
    });
  }
}

function FlechaIcono() {
  return (
    <svg className="cat-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

function Mayorista() {
  return (
    <main className="cat-page may-page">
      <Perfil etiqueta="Catálogo mayorista" hint="Toca una categoría para verla 👇" />

      <section className="may-grid" aria-label="Categorías del catálogo mayorista">
        {/* Todas: tarjeta ancha que abre el catálogo completo */}
        <a
          href={URL_MAYORISTA}
          target="_blank"
          rel="noopener noreferrer"
          className="cat-card may-card may-card--todas"
          id="categoria-todas"
          aria-label="Ver todas las categorías (se abre en una pestaña nueva)"
          onClick={() => trackCategoriaClick('Todas', 'todas')}
        >
          <div className="cat-card-bar may-card-bar">
            <span className="cat-card-name may-card-name">Todas</span>
            <FlechaIcono />
          </div>
          <div className="may-todas-cover" aria-hidden="true">
            <span className="may-todas-watermark">NANOCAPS</span>
            <span className="may-todas-title">VER TODO</span>
            <span className="may-todas-label">EL CATÁLOGO 🔥</span>
          </div>
        </a>

        {CATEGORIAS.map((categoria, i) => {
          const slug = slugCategoria(categoria.nombre)
          const foto = PORTADAS[`../assets/portadas/${categoria.portada ?? slug}.jpg`]

          return (
            <a
              key={slug}
              href={`${URL_MAYORISTA}/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cat-card may-card"
              id={`categoria-${slug}`}
              aria-label={`Ver ${categoria.nombre} (se abre en una pestaña nueva)`}
              onClick={() => trackCategoriaClick(categoria.nombre, slug)}
            >
              <div className="cat-card-bar may-card-bar">
                <span className="cat-card-name may-card-name">{categoria.nombre}</span>
                <FlechaIcono />
              </div>

              {foto ? (
                <div className="may-cover">
                  <img
                    src={foto}
                    alt=""
                    width={640}
                    height={914}
                    loading={i < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="cat-cover may-cover may-cover--texto" aria-hidden="true">
                  <span className="cat-cover-watermark">NANO</span>
                  <span className="cat-cover-handle">@_nanocaps</span>
                  <span className="cat-cover-title">GORRAS</span>
                  <span className="cat-cover-label may-cover-label">{categoria.nombre.toUpperCase()}</span>
                  <span className="may-cover-cta">VER CATEGORÍA</span>
                </div>
              )}
            </a>
          )
        })}
      </section>

      <footer className="cat-footer">© {new Date().getFullYear()} NanoCaps</footer>
    </main>
  )
}

export default Mayorista
