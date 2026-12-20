import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

/* ============================================================
   SUPABASE
   ============================================================ */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY não encontradas. Verifique o .env.local (ou as Environment Variables da Vercel).',
  )
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

/* ============================================================
   CONFIGURAÇÕES (EDITE AQUI)
   ============================================================ */
const ARTISTA = {
  nome: 'Shilton Show',
  estilos: 'MPB e Pop Rock Nacional',
  regioes: 'Vale do Aço e Itabira',
  whatsapp: '5531995233143',
  frase:
    'Voz e violão para deixar a noite do seu bar mais especial. MPB e Pop Rock Nacional ao vivo, do jeito que o público gosta de cantar junto.',
}

const MIDIA = {
  video1: '/compilado.mp4',
  video2: '/compilado2.mp4',
  foto: encodeURI('/WhatsApp Image 2026-12-18 at 22.37.21.jpeg'),
}

/* ============================================================
   TIPOS
   ============================================================ */
interface Show {
  id: number
  data: string
  horario: string
  local: string
  cidade: string
  endereco: string | null
  status: string
}

interface Musica {
  id: number
  musica: string
  artista: string
  genero: string
}

/* ============================================================
   FUNÇÕES AUXILIARES
   ============================================================ */
function linkWhatsApp(mensagem?: string): string {
  const base = `https://wa.me/${ARTISTA.whatsapp}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

function dataISO(d: Date): string {
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
}

function hojeISO(): string {
  return dataISO(new Date())
}

function partesDaData(iso: string) {
  const [ano, mes, dia] = iso.split('-').map(Number)
  const data = new Date(ano, mes - 1, dia)
  return {
    dia: String(dia).padStart(2, '0'),
    mes: data.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
    semana: data.toLocaleDateString('pt-BR', { weekday: 'long' }),
  }
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const [fotoOk, setFotoOk] = useState(true)

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,119,6,0.18),transparent_60%)]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-24">
        <div className="order-2 text-center md:order-1 md:text-left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
            {ARTISTA.estilos}
          </p>
          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl">
            {ARTISTA.nome}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {ARTISTA.frase}
          </p>
          <p className="mt-3 text-sm text-zinc-400">📍 Atendo {ARTISTA.regioes}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#agenda"
              className="rounded-full border border-amber-600 px-7 py-3 text-center font-semibold text-amber-500 transition hover:bg-amber-600 hover:text-black"
            >
              Ver Agenda
            </a>
            <a
              href={linkWhatsApp('Olá! Vi o site do Shilton Show e gostaria de contratar um show.')}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-amber-600 px-7 py-3 text-center font-semibold text-black transition hover:bg-amber-500"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-sm md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-amber-600/30 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black shadow-[0_0_60px_rgba(217,119,6,0.15)]">
            {fotoOk ? (
              <img
                src={MIDIA.foto}
                alt={`Foto de ${ARTISTA.nome}`}
                className="h-full w-full object-cover object-top"
                onError={() => setFotoOk(false)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                <span className="text-7xl">🎸</span>
                <span className="px-6 text-sm text-zinc-400">Foto indisponível no momento</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   GALERIA (somente os 2 vídeos, sem barras pretas laterais)
   ============================================================ */
function Galeria() {
  return (
    <section id="galeria" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-14">
      <h2 className="text-3xl font-bold">
        Veja o <span className="text-amber-600">show</span>
      </h2>
      <p className="mt-2 text-zinc-400">
        Alguns momentos das apresentações ao vivo. Toque no play para assistir.
      </p>

      <div className="mx-auto mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
        {[MIDIA.video1, MIDIA.video2].map((src, i) => (
          <div
            key={src}
            className="overflow-hidden rounded-2xl border border-amber-600/20 bg-black shadow-lg"
          >
            {/* object-cover corta as barras pretas laterais que vieram no arquivo 16:9 */}
            <video
              className="aspect-[9/16] w-full bg-black object-cover object-center"
              controls
              preload="metadata"
              playsInline
              aria-label={`Vídeo ${i + 1} de ${ARTISTA.nome}`}
            >
              <source src={src} type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeo.
            </video>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   AGENDA
   ============================================================ */
function Agenda() {
  const [shows, setShows] = useState<Show[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    async function carregar() {
      const { data, error } = await supabase
        .from('agenda')
        .select('*')
        .eq('status', 'confirmado')
        .gte('data', hojeISO())
        .order('data', { ascending: true })

      if (error) {
        setErro('Não foi possível carregar a agenda agora.')
      } else {
        setShows(data ?? [])
      }
      setCarregando(false)
    }
    carregar()
  }, [])

  return (
    <section id="agenda" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-14">
      <h2 className="text-3xl font-bold">
        Agenda de <span className="text-amber-600">Shows</span>
      </h2>
      <p className="mt-2 text-zinc-400">Venha curtir uma noite com música ao vivo.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {carregando && <p className="text-zinc-400">Carregando agenda...</p>}
        {erro && <p className="text-red-400">{erro}</p>}
        {!carregando && !erro && shows.length === 0 && (
          <p className="text-zinc-400">Nenhum show agendado por enquanto. Volte em breve!</p>
        )}

        {shows.map((show) => {
          const p = partesDaData(show.data)
          const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${show.local} ${show.endereco ?? ''} ${show.cidade}`,
          )}`

          return (
            <article
              key={show.id}
              className="flex gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-4 transition hover:border-amber-600/50"
            >
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-amber-600 text-black">
                <span className="text-3xl font-extrabold leading-none">{p.dia}</span>
                <span className="text-xs font-semibold uppercase">{p.mes}</span>
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-lg font-semibold">{show.local}</h3>
                <p className="text-sm capitalize text-zinc-400">
                  {p.semana} • {show.horario}
                </p>
                <p className="text-sm text-zinc-300">{show.cidade}</p>
                {show.endereco && (
                  <a
                    href={mapa}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-sm text-amber-500 hover:underline"
                  >
                    📍 {show.endereco}
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/* ============================================================
   REPERTÓRIO
   ============================================================ */
function Repertorio() {
  const [musicas, setMusicas] = useState<Musica[]>([])
  const [busca, setBusca] = useState('')
  const [generoAtivo, setGeneroAtivo] = useState('Todos')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    async function carregar() {
      const { data, error } = await supabase
        .from('repertorio')
        .select('*')
        .order('musica', { ascending: true })

      if (error) {
        setErro('Não foi possível carregar o repertório agora.')
      } else {
        setMusicas(data ?? [])
      }
      setCarregando(false)
    }
    carregar()
  }, [])

  const generos = useMemo(() => {
    const unicos = Array.from(new Set(musicas.map((m) => m.genero))).sort()
    return ['Todos', ...unicos]
  }, [musicas])

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return musicas.filter((m) => {
      const passaGenero = generoAtivo === 'Todos' || m.genero === generoAtivo
      const passaBusca =
        termo === '' ||
        m.musica.toLowerCase().includes(termo) ||
        m.artista.toLowerCase().includes(termo)
      return passaGenero && passaBusca
    })
  }, [musicas, busca, generoAtivo])

  return (
    <section id="repertorio" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-14">
      <h2 className="text-3xl font-bold">
        <span className="text-amber-600">Repertório</span>
      </h2>
      <p className="mt-2 text-zinc-400">
        Procure sua música favorita. Se não estiver na lista, é só pedir!
      </p>

      <input
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar por música ou artista..."
        className="mt-6 w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 outline-none focus:border-amber-600"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {generos.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGeneroAtivo(g)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              generoAtivo === g
                ? 'border-amber-600 bg-amber-600 text-black'
                : 'border-white/15 text-zinc-300 hover:border-amber-600'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
        {carregando && <p className="p-4 text-zinc-400">Carregando repertório...</p>}
        {erro && <p className="p-4 text-red-400">{erro}</p>}
        {!carregando && !erro && filtradas.length === 0 && (
          <p className="p-4 text-zinc-400">Nenhuma música encontrada.</p>
        )}

        <ul className="divide-y divide-white/5">
          {filtradas.map((m) => (
            <li
              key={m.id}
              className="flex items-center justify-between gap-3 bg-zinc-900/50 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{m.musica}</p>
                <p className="truncate text-sm text-zinc-400">{m.artista}</p>
              </div>
              <span className="shrink-0 rounded-full bg-amber-600/15 px-3 py-1 text-xs font-semibold text-amber-500">
                {m.genero}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {!carregando && !erro && (
        <p className="mt-3 text-sm text-zinc-500">
          {filtradas.length} {filtradas.length === 1 ? 'música' : 'músicas'}
        </p>
      )}
    </section>
  )
}

/* ============================================================
   ORÇAMENTO DIRETO PELO WHATSAPP
   ============================================================ */
function Orcamento() {
  const mensagem =
    'Olá! Vi o site do Shilton Show e gostaria de pedir um orçamento.\n\n' +
    'Data do evento: \n' +
    'Cidade / local: \n' +
    'Duração aproximada: \n' +
    'Precisa de som próprio: '

  return (
    <section id="orcamento" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-14">
      <div className="overflow-hidden rounded-3xl border border-amber-600/30 bg-gradient-to-br from-amber-600/15 via-zinc-900/80 to-zinc-950 p-7 text-center sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">
          Contrate o show
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Solicite seu <span className="text-amber-600">orçamento</span> pelo WhatsApp
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-zinc-300">
          Quer música ao vivo no seu bar, restaurante ou evento? Mande uma mensagem com a data,
          cidade e duração desejada — respondemos rápido com a disponibilidade e o valor.
        </p>

        <div className="mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-2 text-xs text-zinc-300 sm:text-sm">
          <span className="rounded-full border border-white/10 bg-black/30 px-4 py-1.5">
            📅 Data do evento
          </span>
          <span className="rounded-full border border-white/10 bg-black/30 px-4 py-1.5">
            📍 Cidade / local
          </span>
          <span className="rounded-full border border-white/10 bg-black/30 px-4 py-1.5">
            ⏱️ Duração aproximada
          </span>
          <span className="rounded-full border border-white/10 bg-black/30 px-4 py-1.5">
            🔊 Som próprio (opcional)
          </span>
        </div>

        <a
          href={linkWhatsApp(mensagem)}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-full bg-green-600 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-green-500 sm:text-lg"
        >
          Pedir orçamento no WhatsApp
        </a>

        <p className="mt-4 text-xs text-zinc-500">
          Atendimento em {ARTISTA.regioes}.
        </p>
      </div>
    </section>
  )
}

/* ============================================================
   MODAL DE POLÍTICA DE PRIVACIDADE
   ============================================================ */
function PoliticaPrivacidade({ aberto, onFechar }: { aberto: boolean; onFechar: () => void }) {
  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    document.addEventListener('keydown', aoTeclar)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = ''
    }
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 sm:items-center sm:p-4"
      onClick={onFechar}
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-privacidade"
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-white/10 bg-zinc-900 p-6 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="titulo-privacidade" className="text-xl font-bold text-amber-500">
          Política de Privacidade
        </h3>

        <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300">
          <p>
            O site do <strong>{ARTISTA.nome}</strong> não possui formulários de cadastro e{' '}
            <strong>não coleta nem armazena dados pessoais</strong> dos visitantes em banco de
            dados.
          </p>
          <p>
            A página apenas exibe informações públicas de vídeos, agenda e repertório. Ao clicar
            nos botões de contato ou orçamento, você é redirecionado diretamente para o{' '}
            <strong>WhatsApp</strong>, onde a conversa segue os termos e a política de privacidade
            do próprio aplicativo.
          </p>
          <p>
            Em caso de dúvidas sobre privacidade ou atendimento, fale diretamente pelo{' '}
            <a
              href={linkWhatsApp('Olá! Tenho uma dúvida sobre o site do Shilton Show.')}
              target="_blank"
              rel="noreferrer"
              className="text-amber-500 underline"
            >
              WhatsApp do {ARTISTA.nome}
            </a>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={onFechar}
          className="mt-6 w-full rounded-full bg-amber-600 py-3 font-bold text-black transition hover:bg-amber-500"
        >
          Entendi
        </button>
      </div>
    </div>
  )
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const [modalAberto, setModalAberto] = useState(false)

  return (
    <footer className="border-t border-white/5 px-4 py-10 text-center">
      <p className="text-lg font-bold text-amber-600">{ARTISTA.nome}</p>
      <p className="mt-1 text-sm text-zinc-400">
        {ARTISTA.estilos} • {ARTISTA.regioes}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm">
        <a
          href={linkWhatsApp('Olá! Gostaria de contratar um show.')}
          target="_blank"
          rel="noreferrer"
          className="text-amber-500 hover:underline"
        >
          Fale comigo no WhatsApp
        </a>
        <span className="text-zinc-700">•</span>
        <button
          type="button"
          onClick={() => setModalAberto(true)}
          className="text-zinc-400 hover:text-amber-500 hover:underline"
        >
          Política de Privacidade
        </button>
      </div>
      <p className="mt-6 text-xs text-zinc-600">
        © {new Date().getFullYear()} {ARTISTA.nome}. Todos os direitos reservados.
      </p>

      <PoliticaPrivacidade aberto={modalAberto} onFechar={() => setModalAberto(false)} />
    </footer>
  )
}

/* ============================================================
   APP
   ============================================================ */
export default function App() {
  return (
    <div className="min-h-screen bg-[#0f0f11] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0f0f11]/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#topo" className="text-lg font-bold tracking-wide text-amber-600">
            {ARTISTA.nome}
          </a>
          <div className="flex items-center gap-4 text-sm text-zinc-300">
            <a href="#galeria" className="hidden hover:text-amber-500 sm:inline">
              Vídeos
            </a>
            <a href="#agenda" className="hidden hover:text-amber-500 sm:inline">
              Agenda
            </a>
            <a href="#repertorio" className="hidden hover:text-amber-500 sm:inline">
              Repertório
            </a>
            <a href="#orcamento" className="hidden hover:text-amber-500 sm:inline">
              Orçamento
            </a>
            <a
              href={linkWhatsApp('Olá! Vi o site do Shilton Show e gostaria de mais informações.')}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-amber-600 px-4 py-1.5 font-semibold text-black hover:bg-amber-500"
            >
              WhatsApp
            </a>
          </div>
        </nav>
      </header>

      <main id="topo">
        <Hero />
        <Galeria />
        <Agenda />
        <Repertorio />
        <Orcamento />
      </main>

      <Footer />
    </div>
  )
}
