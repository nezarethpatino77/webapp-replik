import { ArrowRight, Zap, Search, Play, TrendingUp, Target, CheckCircle2, ChevronRight } from 'lucide-react'
import { useAppStore } from '../store/appStore'

const INTEGRATIONS = ['FastMoss', 'Minea', 'Kalodata', 'Dropkiller', 'TikTok', 'Meta Ads']

const HOW_IT_WORKS = [
  { n: '01', title: 'Conecta fuentes', desc: 'Replik analiza FastMoss, Minea, Kalodata, TikTok y más en simultáneo.' },
  { n: '02', title: 'Detecta oportunidades', desc: 'El sistema prioriza productos con señales reales de demanda y bajo saturación.' },
  { n: '03', title: 'Encuentra creativos', desc: 'Busca y agrupa anuncios y videos relevantes de múltiples plataformas.' },
  { n: '04', title: 'Lanza tu test', desc: 'Arma la estructura de campaña y lanza en segundos, no en horas.' },
]

const FEATURES = [
  { icon: <Search size={18} />, title: 'Discovery cross-source', desc: 'Ve oportunidades priorizadas, no tablas por herramienta.' },
  { icon: <Play size={18} />, title: 'Biblioteca de creativos', desc: 'Videos y anuncios agrupados por ángulo y plataforma.' },
  { icon: <TrendingUp size={18} />, title: 'Scoring automático', desc: 'Demanda, saturación, margen y fit calculados al instante.' },
  { icon: <Target size={18} />, title: 'Campaign builder', desc: 'Estructura tu test y configura la campaña sin salir de Replik.' },
  { icon: <Zap size={18} />, title: 'Menos clicks, más tests', desc: 'Pasa de oportunidad a test lanzado en minutos.' },
  { icon: <CheckCircle2 size={18} />, title: 'Validación multi-fuente', desc: 'Confía en señales reales, no en una sola herramienta.' },
]

const METRICS = [
  { value: '10×', label: 'más productos testeados' },
  { value: '−80%', label: 'tiempo operativo' },
  { value: '4 fuentes', label: 'analizadas en paralelo' },
]

export default function Landing() {
  const setRoute = useAppStore((s) => s.setRoute)

  return (
    <div className="min-h-screen bg-[#f5f4f1]">
      {/* Navbar */}
      <nav className="bg-white border-b border-[#ebebeb] h-13 flex items-center px-6 lg:px-12 sticky top-0 z-50">
        <span className="font-mono text-sm font-medium text-[#1a1a1a]">
          replik<span className="text-[#22c55e]">.</span>ai
        </span>
        <div className="ml-auto flex items-center gap-3">
          <button className="text-sm text-[#888] hover:text-[#1a1a1a] transition-colors px-3 py-1.5">
            Ver demo
          </button>
          <button
            onClick={() => setRoute('onboarding')}
            className="bg-[#1a1a1a] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#333] transition-colors flex items-center gap-1.5"
          >
            Probar Replik <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-[#dcfce7] text-[#16a34a] text-xs font-mono px-3 py-1.5 rounded-full mb-8 border border-[#bbf7d0]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] live-dot" />
          Agentes de IA para dropshippers
        </div>

        <h1 className="text-5xl lg:text-6xl font-semibold text-[#1a1a1a] leading-[1.1] mb-6 tracking-tight">
          Testea más productos
          <br />
          <span className="text-[#888]">en menos tiempo</span>
        </h1>

        <p className="text-lg text-[#666] max-w-xl mx-auto mb-10 leading-relaxed">
          Replik.ai usa agentes de IA para buscar oportunidades, encontrar creativos y lanzar testeos por ti. Pasa de 10 a 40 productos testeados en paralelo.
        </p>

        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={() => setRoute('onboarding')}
            className="bg-[#1a1a1a] text-white font-medium px-6 py-3 rounded-xl hover:bg-[#333] transition-all flex items-center gap-2 text-sm shadow-sm"
          >
            Empezar gratis <ArrowRight size={15} />
          </button>
          <button className="bg-white text-[#1a1a1a] font-medium px-6 py-3 rounded-xl hover:bg-[#f5f4f1] transition-all flex items-center gap-2 text-sm border border-[#e0e0e0]">
            <Play size={14} className="text-[#888]" /> Ver demo
          </button>
        </div>

        {/* Metrics strip */}
        <div className="flex items-center justify-center gap-8 mt-14 flex-wrap">
          {METRICS.map((m) => (
            <div key={m.value} className="text-center">
              <div className="text-2xl font-semibold text-[#1a1a1a] font-mono">{m.value}</div>
              <div className="text-xs text-[#888] mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* App preview */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-2xl border border-[#e0e0e0] overflow-hidden shadow-sm">
          {/* Mock app header */}
          <div className="bg-[#f5f4f1] border-b border-[#ebebeb] px-5 py-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f87171]" />
            <div className="w-3 h-3 rounded-full bg-[#fbbf24]" />
            <div className="w-3 h-3 rounded-full bg-[#4ade80]" />
            <div className="flex-1 mx-4 bg-white rounded-md px-3 py-1 text-xs text-[#bbb] font-mono border border-[#ebebeb]">
              app.replik.ai
            </div>
          </div>
          {/* Mock app content */}
          <div className="p-6 bg-[#f5f4f1]">
            <div className="bg-white rounded-xl border border-[#ebebeb] p-4 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#dcfce7] flex items-center justify-center text-[#16a34a] font-mono text-xs font-semibold">88</div>
                <div>
                  <div className="text-sm font-medium text-[#1a1a1a]">Cepillo eléctrico para mascotas</div>
                  <div className="text-xs text-[#aaa] mt-0.5 font-mono">Detectado en 3 fuentes · Saturación baja</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#16a34a] bg-[#f0fdf4] px-2 py-0.5 rounded-md border border-[#bbf7d0]">Kalodata</span>
                <span className="text-xs font-mono text-[#3b82f6] bg-[#eff6ff] px-2 py-0.5 rounded-md border border-[#bfdbfe]">Minea</span>
                <span className="text-xs font-mono text-[#8b5cf6] bg-[#f5f3ff] px-2 py-0.5 rounded-md border border-[#ddd6fe]">TikTok</span>
                <button className="bg-[#1a1a1a] text-white text-xs px-3 py-1 rounded-lg font-medium">Testear</button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '12 oportunidades', sub: 'detectadas hoy', color: 'bg-white' },
                { label: '4 validadas', sub: 'en múltiples fuentes', color: 'bg-white' },
                { label: '24 creativos', sub: 'encontrados', color: 'bg-white' },
              ].map((card) => (
                <div key={card.label} className={`${card.color} rounded-xl border border-[#ebebeb] p-4`}>
                  <div className="text-base font-semibold text-[#1a1a1a]">{card.label}</div>
                  <div className="text-xs text-[#aaa] mt-0.5">{card.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-4">El problema</div>
        <h2 className="text-3xl font-semibold text-[#1a1a1a] mb-6 leading-tight">
          Demasiados tabs, demasiados clicks,<br className="hidden md:block" /> demasiado tiempo.
        </h2>
        <p className="text-[#666] max-w-2xl mx-auto mb-12 leading-relaxed">
          Un dropshipper puede pasar miles de clicks al día entre FastMoss, Minea, Kalodata y TikTok solo para preparar unos pocos testeos. El problema no es la información — el problema es que está fragmentada y es lenta de procesar.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            { before: 'Hoy: revisar 5 herramientas por separado', after: 'Con Replik: 1 feed priorizado' },
            { before: 'Hoy: buscar creativos manualmente', after: 'Con Replik: biblioteca lista al instante' },
            { before: 'Hoy: 3-4 horas para armar un test', after: 'Con Replik: menos de 20 minutos' },
            { before: 'Hoy: decisiones subjetivas', after: 'Con Replik: scoring validado multi-fuente' },
          ].map((item) => (
            <div key={item.before} className="bg-white rounded-xl border border-[#e0e0e0] p-4 text-left">
              <div className="text-sm text-[#aaa] line-through mb-1">{item.before}</div>
              <div className="text-sm text-[#1a1a1a] font-medium flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#22c55e] flex-shrink-0" />
                {item.after}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-4">Cómo funciona</div>
          <h2 className="text-3xl font-semibold text-[#1a1a1a]">De oportunidad a test lanzado</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {HOW_IT_WORKS.map((step) => (
            <div key={step.n} className="bg-white rounded-xl border border-[#e0e0e0] p-5">
              <div className="text-3xl font-mono font-semibold text-[#f0f0f0] mb-3">{step.n}</div>
              <div className="text-sm font-semibold text-[#1a1a1a] mb-2">{step.title}</div>
              <div className="text-xs text-[#888] leading-relaxed">{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Integrations */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-4">Integraciones</div>
        <h2 className="text-2xl font-semibold text-[#1a1a1a] mb-10">Conecta con las herramientas que ya usas</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {INTEGRATIONS.map((name) => (
            <div key={name} className="bg-white border border-[#e0e0e0] rounded-xl px-5 py-3 text-sm font-medium text-[#555] hover:border-[#ccc] hover:text-[#1a1a1a] transition-all">
              {name}
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-4">Capacidades</div>
          <h2 className="text-3xl font-semibold text-[#1a1a1a]">Todo lo que necesitas para testear más rápido</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white rounded-xl border border-[#e0e0e0] p-5 hover:border-[#ccc] transition-all">
              <div className="w-8 h-8 rounded-lg bg-[#f5f4f1] flex items-center justify-center text-[#555] mb-4">
                {f.icon}
              </div>
              <div className="text-sm font-semibold text-[#1a1a1a] mb-1.5">{f.title}</div>
              <div className="text-xs text-[#888] leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="bg-[#1a1a1a] rounded-2xl p-12">
          <h2 className="text-3xl font-semibold text-white mb-4">Listo para testear más rápido</h2>
          <p className="text-[#888] mb-8 max-w-sm mx-auto text-sm leading-relaxed">
            Únete a dropshippers que ya multiplican sus testeos con menos trabajo.
          </p>
          <button
            onClick={() => setRoute('onboarding')}
            className="bg-white text-[#1a1a1a] font-semibold px-8 py-3 rounded-xl hover:bg-[#f0f0f0] transition-all flex items-center gap-2 mx-auto text-sm"
          >
            Empezar ahora <ChevronRight size={15} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#ebebeb] py-8 px-6 text-center">
        <span className="font-mono text-sm text-[#888]">
          replik<span className="text-[#22c55e]">.</span>ai — Testea más. Trabaja menos.
        </span>
      </footer>
    </div>
  )
}
