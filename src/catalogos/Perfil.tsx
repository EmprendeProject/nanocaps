import logoNano from '../assets/LOGO NANO 2.png'

type PerfilProps = {
  /** Píldora amarilla opcional debajo del @ (ej. "Catálogo mayorista") */
  etiqueta?: string
  /** Texto de ayuda debajo del perfil */
  hint: string
}

// Cabecera tipo "link en la bio": logo, nombre y @ de Instagram
function Perfil({ etiqueta, hint }: PerfilProps) {
  return (
    <header className="cat-profile">
      <div className="cat-avatar">
        <img src={logoNano} alt="NanoCaps" />
      </div>
      <h1 className="cat-brand">NanoCaps</h1>
      <p className="cat-handle-text">@_nanocaps</p>
      {etiqueta && <p className="cat-pill">{etiqueta}</p>}
      <p className="cat-hint">{hint}</p>
    </header>
  )
}

export default Perfil
