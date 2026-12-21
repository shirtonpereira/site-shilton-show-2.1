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
  instagram: 'shiltonshowoficial',
  frase:
    'Voz e violão para deixar seu ambiente ainda mais especial, com brasilidades da MPB e Pop Rock Nacional somados a uma interpretação única para um público que gosta de cantar junto.',
}

const MIDIA = {
  video1: '/compilado.mp4',
  video2: '/compilado2.mp4',
  foto: encodeURI('/WhatsApp Image 2026-12-18 at 22.37.21.jpeg'),
}

const INFLUENCIAS = [
  {
    estilo: 'Soul, Balanço e Raiz',
    artistas: [
      'Tim Maia',
      'Sandra Sá',
      'Cassiano',
      'Cláudio Zoli',
      'Fagner',
      'Zé Ramalho',
      'Alceu Valença',
      'Belchior',
    ],
  },
  {
    estilo: 'Nova MPB',
    artistas: ['Adriana Calcanhotto', 'Marisa Monte', 'Ana Carolina', 'Seu Jorge'],
  },
  {
    estilo: 'Grandes Nomes da MPB',
    artistas: ['Djavan', 'Gilberto Gil', 'João Bosco', 'Emílio Santiago'],
  },
  {
    estilo: 'Pop Rock Nacional',
    artistas: ['Frejat', 'Leoni', 'Clube da Esquina', 'Skank', 'Roupa Nova', '14 Bis'],
  },
]

const LINKS_MENU = [
  { href: '#galeria', rotulo: 'Vídeos' },
  { href: '#instagram', rotulo: 'Instagram' },
  { href: '#repertorio', rotulo: 'Repertório' },
  { href: '#orcamento', rotulo: 'Orçamento' },
]

/* ============================================================
   TIPOS
   ============================================================ */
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

function linkInstagram(): string {
  return `https://www.instagram.com/${ARTISTA.instagram}/`
}

// Permite achar "Cláudio" digitando "claudio"
function normalizar(texto: string | null): string {
  return (texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function IconeInstagram({ className = 'h-[18px] w-[18px] shrink-0' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const [fotoOk, setFotoOk] = useState(true)

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,119,6,0.18),transparent_60%)]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:gap-10 md:py-24">
        <div className="order-2 text-center md:order-1 md:text-left">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">
            {ARTISTA.estilos}
          </p>
          <h1 className="text-5xl font-extrabold leading-tight sm:text-6xl">{ARTISTA.nome}</h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {ARTISTA.frase}
          </p>
          <p className="mt-3 text-sm text-zinc-400">📍 Atendo {ARTISTA.regioes}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#galeria"
              className="rounded-full border border-amber-600 px-7 py-3 text-center font-semibold text-amber-500 transition hover:bg-amber-600 hover:text-black"
            >
              Ver Vídeos
            </a>
            <a
              href={linkWhatsApp('Olá! Vi o site do Shilton Show e gostaria de contratar um show.')}
              target="_blank"
              rel="noopener noreferrer"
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
   GALERIA
   ============================================================ */
function Galeria() {
  return (
    <section id="galeria" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-14 sm:scroll-mt-16">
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
            <video
              className="aspect-[9/16] w-full bg-black object-cover object-center"
              controls
              preload="metadata"
              playsInline
              aria-label={`Vídeo ${i + 1} de ${ARTISTA.nome}`}
            >
              {/* #t=0.1 ajuda o celular a mostrar uma miniatura antes do play */}
              <source src={`${src}#t=0.1`} type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeo.
            </video>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
   INSTAGRAM
   ============================================================ */
function Instagram() {
  return (
    <section id="instagram" className="scroll-mt-24 px-4 py-8 sm:scroll-mt-16">
      <div className="mx-auto max-w-2xl rounded-3xl border border-amber-600/30 bg-gradient-to-b from-amber-600/15 to-zinc-900/60 px-6 py-10 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-600 text-black">
          <IconeInstagram className="h-11 w-11" />
        </div>
        <h2 className="mt-5 text-3xl font-bold">
          Siga no <span className="text-amber-600">Instagram</span>
        </h2>
        <p className="mt-2 break-words text-lg font-semibold text-zinc-100">
          @{ARTISTA.instagram}
        </p>
        <p className="mx-auto mt-2 max-w-md text-zinc-400">
          Acompanhe vídeos recentes, bastidores e novidades.
        </p>
        <a
          href={linkInstagram()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-amber-600 px-8 py-4 font-bold text-black transition hover:bg-amber-500 sm:inline-flex sm:w-auto"
        >
          <IconeInstagram />
          Seguir no Instagram
        </a>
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

  useEffect(() => {
    async function carregar() {
      const { data, error } = await supabase
        .from('repertorio')
        .select('*')
        .order('musica', { ascending: true })

      if (error) {
        console.warn('Erro ao carregar o repertório:', error.message)
      } else {
        setMusicas(data ?? [])
      }
      setCarregando(false)
    }
    carregar()
  }, [])

  const generos = useMemo(() => {
    const unicos = Array.from(new Set(musicas.map((m) => m.genero).filter(Boolean))).sort()
    return ['Todos', ...unicos]
  }, [musicas])

  const filtradas = useMemo(() => {
    const termo = normalizar(busca.trim())
    return musicas.filter((m) => {
      const passaGenero = generoAtivo === 'Todos' || m.genero === generoAtivo
      const passaBusca =
        normalizar(m.musica).includes(termo) || normalizar(m.artista).includes(termo)
      return passaGenero && passaBusca
    })
  }, [musicas, busca, generoAtivo])

  return (
    <section id="repertorio" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-14 sm:scroll-mt-16">
      <h2 className="text-3xl font-bold">Repertório</h2>
      <p className="mt-2 text-zinc-400">
        Clássicos para envolver o ambiente e fazer o público cantar junto. As músicas se adaptam
        ao estilo de cada evento.
      </p>

      <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
        {INFLUENCIAS.map((grupo) => (
          <div key={grupo.estilo} className="py-5">
            <h3 className="font-semibold text-amber-500">{grupo.estilo}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {grupo.artistas.map((artista) => (
                <li key={artista} className="rounded-full bg-zinc-800/80 px-3 py-1.5 text-sm text-zinc-200">
                  {artista}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="mt-12 text-xl font-semibold text-zinc-100">Lista de músicas</h3>

      {carregando ? (
        <p className="mt-4 text-zinc-400">Carregando músicas...</p>
      ) : musicas.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 text-zinc-400">
          A lista de músicas não está disponível no momento.{' '}
          <a
            href={linkWhatsApp('Olá! Gostaria de saber mais sobre o repertório.')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-500 underline"
          >
            Pergunte pelo WhatsApp
          </a>
          .
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-zinc-400">
            Procure sua música favorita. Se não estiver na lista, é só pedir!
          </p>

          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por música ou artista..."
            aria-label="Buscar por música ou artista"
            className="mt-5 w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-base text-zinc-100 placeholder-zinc-500 outline-none focus:border-amber-600"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {generos.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGeneroAtivo(g)}
                aria-pressed={generoAtivo === g}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  generoAtivo === g
                    ? 'border-amber-600 bg-amber-600 text-black'
                    : 'border-white/15 text-zinc-300 hover:border-amber-600'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="mt-6 max-h-[28rem] overflow-y-auto rounded-2xl border border-white/10">
            {filtradas.length === 0 && (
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

          <p className="mt-3 text-sm text-zinc-500">
            {filtradas.length} {filtradas.length === 1 ? 'música' : 'músicas'}
          </p>
        </>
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
    <section id="orcamento" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-14 sm:scroll-mt-16">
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
          {['📅 Data do evento', '📍 Cidade / local', '⏱️ Duração aproximada', '🔊 Som próprio (opcional)'].map(
            (item) => (
              <span key={item} className="rounded-full border border-white/10 bg-black/30 px-4 py-1.5">
                {item}
              </span>
            ),
          )}
        </div>

        <a
          href={linkWhatsApp(mensagem)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-green-600 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-green-500 sm:text-lg"
        >
          Pedir orçamento no WhatsApp
        </a>

        <p className="mt-4 text-xs text-zinc-500">Atendimento em {ARTISTA.regioes}.</p>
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
            A página apenas exibe informações públicas de vídeos e repertório. Ao clicar nos
            botões de contato ou orçamento, você é redirecionado diretamente para o{' '}
            <strong>WhatsApp</strong>, onde a conversa segue os termos e a política de privacidade
            do próprio aplicativo.
          </p>
          <p>
            Em caso de dúvidas sobre privacidade ou atendimento, fale diretamente pelo{' '}
            <a
              href={linkWhatsApp('Olá! Tenho uma dúvida sobre o site do Shilton Show.')}
              target="_blank"
              rel="noopener noreferrer"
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
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm">
        <a
          href={linkWhatsApp('Olá! Gostaria de contratar um show.')}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-500 hover:underline"
        >
          Fale comigo no WhatsApp
        </a>
        <a
          href={linkInstagram()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-amber-500"
        >
          <IconeInstagram className="h-4 w-4 shrink-0" />
          @{ARTISTA.instagram}
        </a>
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
        {/* No celular os links descem para uma segunda linha */}
        <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
          <a href="#topo" className="text-lg font-bold tracking-wide text-amber-600">
            {ARTISTA.nome}
          </a>
          <div className="order-3 flex w-full justify-between text-sm text-zinc-300 sm:order-2 sm:ml-auto sm:w-auto sm:gap-4">
            {LINKS_MENU.map((link) => (
              <a key={link.href} href={link.href} className="py-1 hover:text-amber-500">
                {link.rotulo}
              </a>
            ))}
          </div>
          <a
            href={linkWhatsApp('Olá! Vi o site do Shilton Show e gostaria de mais informações.')}
            target="_blank"
            rel="noopener noreferrer"
            className="order-2 rounded-full bg-amber-600 px-4 py-1.5 text-sm font-semibold text-black hover:bg-amber-500 sm:order-3"
          >
            WhatsApp
          </a>
        </nav>
      </header>

      <main id="topo">
        <Hero />
        <Galeria />
        <Instagram />
        <Repertorio />
        <Orcamento />
      </main>

      <Footer />
    </div>
  )
}