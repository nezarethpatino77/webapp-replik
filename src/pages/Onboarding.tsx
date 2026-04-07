import { Package, Compass, ArrowRight } from 'lucide-react'
import { useAppStore } from '../store/appStore'

export default function Onboarding() {
  const { setRoute, setUserPath } = useAppStore()

  const handleChoice = (path: 'with-product' | 'discover') => {
    setUserPath(path)
    setRoute(path === 'with-product' ? 'product-intake' : 'discovery')
  }

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#f5f4f1] flex flex-col items-center justify-center px-6 py-16">
      <div className="text-center mb-12 fade-in">
        <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-4">Empezar</div>
        <h1 className="text-3xl font-semibold text-[#1a1a1a] mb-3">¿Cuál es tu situación hoy?</h1>
        <p className="text-[#888] text-sm max-w-sm mx-auto leading-relaxed">
          Dinos dónde estás para llevarte al camino correcto.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 w-full max-w-2xl fade-in">
        {/* Option A: Already have product */}
        <button
          onClick={() => handleChoice('with-product')}
          className="group bg-white border border-[#e0e0e0] rounded-2xl p-8 text-left hover:border-[#1a1a1a] hover:shadow-sm transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-[#f5f4f1] flex items-center justify-center mb-6 group-hover:bg-[#1a1a1a] transition-colors">
            <Package size={22} className="text-[#555] group-hover:text-white transition-colors" />
          </div>
          <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-2">Ruta A</div>
          <h2 className="text-lg font-semibold text-[#1a1a1a] mb-3">Ya tengo un producto</h2>
          <p className="text-sm text-[#888] leading-relaxed mb-6">
            Ya sabes qué quieres probar. Replik te ayuda a encontrar creativos y lanzar el test más rápido.
          </p>
          <div className="flex items-center gap-2 text-sm font-medium text-[#1a1a1a] group-hover:gap-3 transition-all">
            Continuar con mi producto <ArrowRight size={15} />
          </div>
        </button>

        {/* Option B: Discover products */}
        <button
          onClick={() => handleChoice('discover')}
          className="group bg-white border border-[#e0e0e0] rounded-2xl p-8 text-left hover:border-[#1a1a1a] hover:shadow-sm transition-all"
        >
          <div className="w-12 h-12 rounded-xl bg-[#f5f4f1] flex items-center justify-center mb-6 group-hover:bg-[#1a1a1a] transition-colors">
            <Compass size={22} className="text-[#555] group-hover:text-white transition-colors" />
          </div>
          <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-2">Ruta B</div>
          <h2 className="text-lg font-semibold text-[#1a1a1a] mb-3">Quiero encontrar productos</h2>
          <p className="text-sm text-[#888] leading-relaxed mb-6">
            Replik analiza múltiples fuentes para mostrarte oportunidades que valen la pena testear hoy.
          </p>
          <div className="flex items-center gap-2 text-sm font-medium text-[#1a1a1a] group-hover:gap-3 transition-all">
            Explorar oportunidades <ArrowRight size={15} />
          </div>
        </button>
      </div>

      {/* Context strip */}
      <div className="flex items-center gap-6 mt-10 text-xs text-[#bbb] font-mono flex-wrap justify-center fade-in">
        {['FastMoss', 'Minea', 'Kalodata', 'TikTok', 'Meta Ads'].map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>
  )
}
