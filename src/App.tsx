import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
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
  whatsapp: '5533984447219',
  frase:
    'Voz e violão para deixar a noite do seu bar mais especial. MPB e Pop Rock Nacional ao vivo, do jeito que o público gosta de cantar junto.',
}

const PRECOS = {
  valorHora: 200, // R$ por hora de show
  somProprio: 300, // R$ adicional se levar equipamento de som
  kmGratis: 15, // deslocamento só é cobrado acima desta distância
  valorKm: 2.5, // R$ por km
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

interface ResultadoOrcamento {
  valorBase: number
  adicionalSom: number
  adicionalDeslocamento: number
  valorTotal: number
}

/* ============================================================
   FUNÇÕES AUXILIARES
   ============================================================ */
function calcularOrcamento(
  horas: number,
  distanciaKm: number,
  comSomProprio: boolean,
): ResultadoOrcamento {
  const valorBase = horas * PRECOS.valorHora
  const adicionalSom = comSomProprio ? PRECOS.somProprio : 0
  const adicionalDeslocamento =
    distanciaKm > PRECOS.kmGratis ? distanciaKm * PRECOS.valorKm : 0

  return {
    valorBase,
    adicionalSom,
    adicionalDeslocamento,
    valorTotal: valorBase + adicionalSom + adicionalDeslocamento,
  }
}

function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function linkWhatsApp(mensagem?: string): string {
  const base = `https://wa.me/${ARTISTA.whatsapp}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

function hojeISO(): string {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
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
                src="/foto-shilton.jpg"
                alt={`Foto de ${ARTISTA.nome}`}
                className="h-full w-full object-cover"
                onError={() => setFotoOk(false)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                <span className="text-7xl">🎸</span>
                <span className="px-6 text-sm text-zinc-400">
                  Coloque a foto em <code className="text-amber-500">public/foto-shilton.jpg</code>
                </span>
              </div>
            )}
          </div>
        </div>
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
   SIMULADOR DE ORÇAMENTO
   ============================================================ */
const OPCOES_HORAS = [2, 3, 4, 5]

function Simulador() {
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [dataEvento, setDataEvento] = useState('')
  const [horas, setHoras] = useState(3)
  const [distancia, setDistancia] = useState('')
  const [somProprio, setSomProprio] = useState(false)

  const [resultado, setResultado] = useState<ResultadoOrcamento | null>(null)
  const [mensagemWhats, setMensagemWhats] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [aviso, setAviso] = useState<string | null>(null)
  const [erroForm, setErroForm] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setErroForm(null)
    setAviso(null)

    const digitos = telefone.replace(/\D/g, '')
    if (nome.trim().length < 2) {
      setErroForm('Informe seu nome.')
      return
    }
    if (digitos.length < 10) {
      setErroForm('Informe um telefone válido com DDD.')
      return
    }

    const km = Math.max(0, parseInt(distancia || '0', 10) || 0)
    const calculo = calcularOrcamento(horas, km, somProprio)

    setEnviando(true)

    // Insert SEM .select(), pois a tabela não tem política de leitura pública
    const { error } = await supabase.from('orcamentos').insert({
      nome_cliente: nome.trim(),
      telefone: digitos,
      data_evento: dataEvento || null,
      horas_show: horas,
      distancia_km: km,
      com_som_proprio: somProprio,
      valor_estimado: calculo.valorTotal,
    })

    setEnviando(false)

    if (error) {
      setAviso(
        'Sua estimativa foi calculada, mas não conseguimos registrar o pedido. Envie pelo WhatsApp para garantir o contato.',
      )
    }

    const dataTexto = dataEvento ? dataEvento.split('-').reverse().join('/') : 'a combinar'

    const mensagem =
      `Olá! Fiz uma simulação no site do Shilton Show:\n\n` +
      `👤 Nome: ${nome.trim()}\n` +
      `📅 Data do evento: ${dataTexto}\n` +
      `⏱️ Duração: ${horas} horas\n` +
      `🚗 Distância: ${km} km\n` +
      `🔊 Som próprio: ${somProprio ? 'Sim' : 'Não'}\n` +
      `💰 Estimativa: ${formatarMoeda(calculo.valorTotal)}\n\n` +
      `Gostaria de confirmar a disponibilidade e fechar o show.`

    setMensagemWhats(mensagem)
    setResultado(calculo)
  }

  const inputClasse =
    'w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 outline-none focus:border-amber-600'

  return (
    <section id="orcamento" className="mx-auto max-w-3xl scroll-mt-16 px-4 py-14">
      <h2 className="text-3xl font-bold">
        Simulador de <span className="text-amber-600">Orçamento</span>
      </h2>
      <p className="mt-2 text-zinc-400">
        Descubra uma estimativa do cachê em poucos segundos. O valor final é confirmado pelo WhatsApp.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-zinc-300" htmlFor="nome">
              Seu nome
            </label>
            <input
              id="nome"
              className={inputClasse}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: João Silva"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-zinc-300" htmlFor="telefone">
              WhatsApp / Telefone
            </label>
            <input
              id="telefone"
              type="tel"
              inputMode="tel"
              className={inputClasse}
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="(33) 99999-9999"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-300" htmlFor="data">
            Data do evento (opcional)
          </label>
          <input
            id="data"
            type="date"
            className={inputClasse}
            value={dataEvento}
            onChange={(e) => setDataEvento(e.target.value)}
          />
        </div>

        <div>
          <span className="mb-2 block text-sm text-zinc-300">Duração do show</span>
          <div className="grid grid-cols-4 gap-2">
            {OPCOES_HORAS.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHoras(h)}
                className={`rounded-xl border py-3 font-semibold transition ${
                  horas === h
                    ? 'border-amber-600 bg-amber-600 text-black'
                    : 'border-white/15 text-zinc-300 hover:border-amber-600'
                }`}
              >
                {h}h
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm text-zinc-300" htmlFor="km">
            Distância até o local (km)
          </label>
          <input
            id="km"
            type="number"
            inputMode="numeric"
            min={0}
            className={inputClasse}
            value={distancia}
            onChange={(e) => setDistancia(e.target.value)}
            placeholder="Ex: 20"
          />
          <p className="mt-1 text-xs text-zinc-500">
            Deslocamento cobrado apenas acima de {PRECOS.kmGratis} km.
          </p>
        </div>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 p-4">
          <input
            type="checkbox"
            checked={somProprio}
            onChange={(e) => setSomProprio(e.target.checked)}
            className="h-5 w-5 accent-amber-600"
          />
          <span className="text-zinc-200">Precisa que leve equipamento de som próprio?</span>
        </label>

        {erroForm && <p className="text-sm text-red-400">{erroForm}</p>}

        <button
          type="submit"
          disabled={enviando}
          className="w-full rounded-full bg-amber-600 py-3.5 text-lg font-bold text-black transition hover:bg-amber-500 disabled:opacity-60"
        >
          {enviando ? 'Calculando...' : 'Calcular orçamento'}
        </button>
      </form>

      {resultado && (
        <div className="mt-6 rounded-2xl border border-amber-600/40 bg-amber-600/10 p-5 sm:p-8">
          <p className="text-sm uppercase tracking-widest text-amber-500">Estimativa de cachê</p>
          <p className="mt-1 text-4xl font-extrabold text-amber-500">
            {formatarMoeda(resultado.valorTotal)}
          </p>

          <ul className="mt-4 space-y-1 text-sm text-zinc-300">
            <li className="flex justify-between">
              <span>Show ({horas}h)</span>
              <span>{formatarMoeda(resultado.valorBase)}</span>
            </li>
            {resultado.adicionalSom > 0 && (
              <li className="flex justify-between">
                <span>Equipamento de som</span>
                <span>{formatarMoeda(resultado.adicionalSom)}</span>
              </li>
            )}
            {resultado.adicionalDeslocamento > 0 && (
              <li className="flex justify-between">
                <span>Deslocamento</span>
                <span>{formatarMoeda(resultado.adicionalDeslocamento)}</span>
              </li>
            )}
          </ul>

          {aviso && <p className="mt-4 text-sm text-yellow-400">{aviso}</p>}

          <a
            href={linkWhatsApp(mensagemWhats)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 block rounded-full bg-green-600 py-3.5 text-center text-lg font-bold text-white transition hover:bg-green-500"
          >
            Enviar orçamento no WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-zinc-500">
            Valor estimado, sujeito a confirmação de agenda e detalhes do evento.
          </p>
        </div>
      )}
    </section>
  )
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-10 text-center">
      <p className="text-lg font-bold text-amber-600">{ARTISTA.nome}</p>
      <p className="mt-1 text-sm text-zinc-400">
        {ARTISTA.estilos} • {ARTISTA.regioes}
      </p>
      <a
        href={linkWhatsApp('Olá! Gostaria de contratar um show.')}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-block text-sm text-amber-500 hover:underline"
      >
        Fale comigo no WhatsApp
      </a>
      <p className="mt-6 text-xs text-zinc-600">
        © {new Date().getFullYear()} {ARTISTA.nome}. Todos os direitos reservados.
      </p>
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
        <Agenda />
        <Repertorio />
        <Simulador />
      </main>

      <Footer />
    </div>
  )
}