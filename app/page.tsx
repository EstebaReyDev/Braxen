const problemItems = [
  {
    title: "Mensaje confuso",
    text: "Si no se entiende rápido lo que hacés, perdés oportunidades cada día.",
  },
  {
    title: "Diseño sin foco",
    text: "Una web linda no alcanza si no guía a la acción correcta.",
  },
  {
    title: "Sin estrategia",
    text: "Sin estructura de conversión, las visitas no se transforman en clientes.",
  },
];

const solutionItems = [
  {
    title: "Mensaje directo",
    text: "Tu propuesta se entiende en segundos.",
  },
  {
    title: "CTA estratégico",
    text: "Guiamos al usuario para que te contacte sin fricción.",
  },
  {
    title: "Enfoque comercial",
    text: "Tu web deja de ser una vidriera y empieza a ser una herramienta de ventas.",
  },
];

const benefits = [
  "Más consultas de personas interesadas en lo que ofrecés.",
  "Más ventas con una web pensada para cerrar oportunidades.",
  "Imagen profesional que genera confianza desde el primer segundo.",
  "Una página hecha para atraer clientes, no solo para decorar.",
];

const testimonials = [
  {
    quote:
      "Pasamos de recibir mensajes sueltos a tener consultas todos los días. La web empezó a trabajar por nosotros.",
    author: "María G. · Clínica estética",
  },
  {
    quote:
      "Antes nadie entendía bien nuestro servicio. Ahora llegan clientes con intención de compra y todo es más simple.",
    author: "Diego P. · Estudio contable",
  },
  {
    quote:
      "La diferencia fue inmediata: más llamadas, más reuniones y una imagen mucho más profesional.",
    author: "Valentina R. · Empresa de reformas",
  },
];

const sectionTitle = "text-2xl font-bold tracking-tight sm:text-4xl";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(1200px_700px_at_10%_-10%,rgba(79,124,255,0.16),transparent_55%),radial-gradient(900px_500px_at_100%_0%,rgba(124,77,255,0.14),transparent_50%),#080b14]">
      <section className="grid min-h-[92vh] place-items-center px-4 py-10">
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-line bg-gradient-to-br from-[#11162ae6] to-[#0f1425f2] p-8 text-center shadow-glow sm:p-14">
          <span className="mb-5 inline-block rounded-full border border-[#2e457f] bg-[#4f7cff1c] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#c8d6ff]">
            Páginas web para negocios que quieren vender más
          </span>
          <h1 className="mx-auto mb-4 max-w-[18ch] text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Tu negocio necesita clientes. Nosotros construimos la web que los convierte.
          </h1>
          <p className="mx-auto max-w-3xl text-base text-muted sm:text-xl">
            Diseñamos páginas claras, rápidas y orientadas a resultados para que más personas te escriban, te llamen y te compren.
          </p>
          <a href="#contacto" className="cta mt-8 inline-flex">
            Solicitar mi página web
          </a>
        </div>
      </section>

      <section className="border-t border-[#3b4e8166] px-4 py-20" id="problema">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className={sectionTitle}>El problema no es tu negocio. Es tu presencia online.</h2>
          <p className="mt-4 max-w-3xl text-muted">
            Muchos negocios tienen web, pero no tienen resultados. El visitante entra, no entiende qué ofrecés y se va sin contactarte.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {problemItems.map((item) => (
              <article key={item.title} className="rounded-2xl border border-line bg-card p-5 text-[#d4def9]">
                <strong className="mb-2 block text-lg text-white">{item.title}</strong>
                {item.text}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#3b4e8166] px-4 py-20" id="solucion">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className={sectionTitle}>La solución: una web hecha para convertir</h2>
          <p className="mt-4 max-w-3xl text-muted">
            Creamos páginas enfocadas en vender. Cada bloque, cada texto y cada botón están pensados para generar consultas reales.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {solutionItems.map((item) => (
              <article key={item.title} className="rounded-2xl border border-line bg-card p-5 text-[#d4def9]">
                <strong className="mb-2 block text-lg text-white">{item.title}</strong>
                {item.text}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#3b4e8166] px-4 py-20" id="beneficios">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className={sectionTitle}>Beneficios claros para tu negocio</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 rounded-xl border border-line bg-card p-4 text-[#dbe5ff]">
                <span className="mt-0.5 inline-grid h-6 w-6 flex-none place-items-center rounded-full bg-[#41d6a229] font-bold text-[#41d6a2]">
                  ✓
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[#3b4e8166] px-4 py-20" id="confianza">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className={sectionTitle}>Negocios que ya dieron el paso</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.author} className="rounded-2xl border border-line bg-gradient-to-b from-[#0f1425f2] to-[#0c111eff] p-6">
                <p className="mb-3 text-[#e4ecff]">&ldquo;{t.quote}&rdquo;</p>
                <cite className="text-sm not-italic text-[#b5c3e9]">{t.author}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#3b4e8166] px-4 pb-24 pt-20" id="contacto">
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-[#3b4f8a] bg-gradient-to-br from-[#4f7cff24] to-[#7c4dff1f] p-8 text-center sm:p-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Tu negocio necesita clientes. Nosotros construimos la web que los convierte.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#d6e0ff]">
            Si querés una página que realmente te ayude a vender, este es el momento.
          </p>
          <a href="mailto:hola@tumarca.com?subject=Quiero%20mi%20p%C3%A1gina%20web" className="cta mt-8 inline-flex">
            Quiero mi página web ahora
          </a>
        </div>
      </section>

      <footer className="border-t border-[#3b4e8159] px-4 py-8 text-center text-sm text-[#8e9bc0]">
        © 2026 TuMarca Web · Páginas web profesionales para negocios.
      </footer>
    </main>
  );
}
