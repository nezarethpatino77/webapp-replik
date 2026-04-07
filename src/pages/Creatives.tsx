import { useState, useMemo } from 'react'
import { Play, Download, CheckCircle2, ArrowRight, Filter } from 'lucide-react'
import { useAppStore } from '../store/appStore'
import { generateCreatives, DISCOVERY_PRODUCTS, SOURCES, ANGLE_TYPES, type Creative } from '../data/mock'

function CreativeCard({ creative, selected, onToggle }: {
  creative: Creative
  selected: boolean
  onToggle: () => void
}) {
  const platformColor: Record<string, string> = {
    TikTok: 'text-[#1a1a1a] bg-[#f0f0f0] border-[#e0e0e0]',
    Facebook: 'text-[#3b82f6] bg-[#eff6ff] border-[#bfdbfe]',
    Kalodata: 'text-[#8b5cf6] bg-[#f5f3ff] border-[#ddd6fe]',
    Minea: 'text-[#f59e0b] bg-[#fffbeb] border-[#fde68a]',
    FastMoss: 'text-[#ec4899] bg-[#fdf2f8] border-[#fbcfe8]',
    Pipiads: 'text-[#22c55e] bg-[#f0fdf4] border-[#bbf7d0]',
  }

  return (
    <div
      onClick={onToggle}
      className={`rounded-xl border overflow-hidden cursor-pointer transition-all fade-in ${
        selected ? 'border-[#1a1a1a] shadow-sm' : 'border-[#e0e0e0] hover:border-[#ccc] hover:-translate-y-0.5'
      }`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[9/16] bg-[#f5f4f1] overflow-hidden">
        <img
          src={creative.thumbnail}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Overlay */}
        <div className={`absolute inset-0 bg-black/20 flex flex-col items-center justify-center gap-2 transition-opacity ${
          selected ? 'opacity-100' : 'opacity-0 hover:opacity-100'
        }`}>
          <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
            <Play size={12} className="text-[#1a1a1a] ml-0.5" />
          </div>
          <div className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center">
            <Download size={10} className="text-[#555]" />
          </div>
        </div>
        {/* Check */}
        {selected && (
          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#1a1a1a] flex items-center justify-center">
            <CheckCircle2 size={12} className="text-white" />
          </div>
        )}
        {/* ID */}
        <div className="absolute bottom-2 left-2 text-[9px] font-mono text-white/70">{creative.id}</div>
        {/* Duration */}
        <div className="absolute bottom-2 right-2 text-[9px] font-mono bg-black/50 text-white px-1.5 py-0.5 rounded">
          {creative.duration}
        </div>
      </div>

      {/* Info */}
      <div className="bg-white p-2.5 border-t border-[#f5f5f5]">
        <div className="flex items-center justify-between mb-1.5">
          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${platformColor[creative.platform] || platformColor.TikTok}`}>
            {creative.platform}
          </span>
          <span className="text-[10px] font-mono text-[#aaa]">{creative.views}</span>
        </div>
        <div className="text-[10px] text-[#888] leading-snug truncate">{creative.hook_text}</div>
        <div className="mt-1.5">
          <span className="text-[9px] font-mono text-[#bbb] bg-[#f5f4f1] px-1.5 py-0.5 rounded">
            {creative.angle_type}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Creatives() {
  const { userPath, productBrief, selectedProducts, selectedCreatives, toggleCreative, setRoute } = useAppStore()

  const [activeProductId, setActiveProductId] = useState<string | null>(
    selectedProducts.length > 0 ? selectedProducts[0].id : 'custom'
  )
  const [activePlatform, setActivePlatform] = useState('Todos')
  const [activeAngle, setActiveAngle] = useState('Todos')

  // Generate creatives for each product
  const creativesMap = useMemo(() => {
    const map: Record<string, Creative[]> = {}
    if (userPath === 'with-product') {
      map['custom'] = generateCreatives('custom', 18)
    } else {
      selectedProducts.forEach((p) => {
        map[p.id] = generateCreatives(p.id, 14)
      })
    }
    return map
  }, [userPath, selectedProducts])

  const products = userPath === 'with-product'
    ? [{ id: 'custom', name: productBrief.name || 'Mi producto' }]
    : selectedProducts.map((p) => ({ id: p.id, name: p.name }))

  const currentProductId = activeProductId || products[0]?.id || 'custom'
  const allCreatives = creativesMap[currentProductId] || []

  const filtered = allCreatives.filter((c) => {
    if (activePlatform !== 'Todos' && c.platform !== activePlatform) return false
    if (activeAngle !== 'Todos' && c.angle_type !== activeAngle) return false
    return true
  })

  const totalSelected = selectedCreatives.length
  const currentProduct = userPath === 'with-product'
    ? null
    : DISCOVERY_PRODUCTS.find((p) => p.id === currentProductId)

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#f5f4f1] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-[#ebebeb] px-6 py-4 sticky top-[52px] z-40">
        <div className="max-w-6xl mx-auto flex items-start justify-between gap-4">
          <div>
            <h1 className="text-base font-semibold text-[#1a1a1a] mb-1">
              {userPath === 'with-product'
                ? `Creativos para "${productBrief.name || 'tu producto'}"`
                : 'Creativos encontrados'}
            </h1>
            <p className="text-xs text-[#888] font-mono">
              {allCreatives.length} creativos · {SOURCES.join(' · ')}
            </p>
          </div>
          {totalSelected > 0 && (
            <button
              onClick={() => setRoute('campaign')}
              className="bg-[#1a1a1a] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#333] transition-all flex items-center gap-2 flex-shrink-0"
            >
              Armar campaña ({totalSelected}) <ArrowRight size={14} />
            </button>
          )}
        </div>

        {/* Product tabs (multi-product) */}
        {products.length > 1 && (
          <div className="max-w-6xl mx-auto mt-4 flex gap-2 flex-wrap">
            {products.map((p) => {
              const count = selectedCreatives.filter((c) => c.product_id === p.id).length
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveProductId(p.id)}
                  className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg border transition-all ${
                    currentProductId === p.id
                      ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                      : 'bg-white text-[#555] border-[#e0e0e0] hover:border-[#ccc]'
                  }`}
                >
                  <span className="max-w-[120px] truncate">{p.name}</span>
                  {count > 0 && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      currentProductId === p.id ? 'bg-white/20 text-white' : 'bg-[#dcfce7] text-[#16a34a]'
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>

      <div className="flex flex-1 max-w-6xl mx-auto w-full px-6 py-5 gap-5">
        {/* Sidebar filters */}
        <div className="w-48 flex-shrink-0">
          <div className="sticky top-[140px] space-y-4">
            {/* Product info (if discovery) */}
            {currentProduct && (
              <div className="bg-white rounded-xl border border-[#e0e0e0] p-4 fade-in">
                <img src={currentProduct.image} alt="" className="w-full h-28 object-cover rounded-lg mb-3 bg-[#f5f4f1]" />
                <div className="text-xs font-medium text-[#1a1a1a] leading-snug mb-1">{currentProduct.name}</div>
                <div className="text-[10px] font-mono text-[#888]">{currentProduct.category} · {currentProduct.market}</div>
                <div className="mt-2 flex items-center gap-1 flex-wrap">
                  {currentProduct.sources_detected.map((s) => (
                    <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#f5f4f1] text-[#888] border border-[#ebebeb]">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Platform filter */}
            <div className="bg-white rounded-xl border border-[#e0e0e0] p-4">
              <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <Filter size={10} /> Plataforma
              </div>
              <div className="space-y-1">
                {['Todos', ...SOURCES].map((s) => (
                  <button
                    key={s}
                    onClick={() => setActivePlatform(s)}
                    className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all ${
                      activePlatform === s
                        ? 'bg-[#1a1a1a] text-white font-medium'
                        : 'text-[#555] hover:bg-[#f5f4f1]'
                    }`}
                  >
                    {s}
                    {s !== 'Todos' && (
                      <span className="ml-1 text-[10px] font-mono opacity-50">
                        {allCreatives.filter((c) => c.platform === s).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Angle filter */}
            <div className="bg-white rounded-xl border border-[#e0e0e0] p-4">
              <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-3">Ángulo</div>
              <div className="space-y-1">
                {['Todos', ...ANGLE_TYPES].map((a) => (
                  <button
                    key={a}
                    onClick={() => setActiveAngle(a)}
                    className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all leading-snug ${
                      activeAngle === a
                        ? 'bg-[#1a1a1a] text-white font-medium'
                        : 'text-[#555] hover:bg-[#f5f4f1]'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Creatives grid */}
        <div className="flex-1 min-w-0">
          {/* Selection summary */}
          {totalSelected > 0 && (
            <div className="bg-white rounded-xl border border-[#e0e0e0] p-3 mb-4 flex items-center gap-3 fade-in">
              <div className="flex gap-1 flex-wrap flex-1">
                {selectedCreatives.slice(0, 6).map((c) => (
                  <img key={c.id} src={c.thumbnail} alt="" className="w-7 h-10 rounded object-cover bg-[#f5f4f1]" />
                ))}
                {selectedCreatives.length > 6 && (
                  <div className="w-7 h-10 rounded bg-[#f5f4f1] border border-[#e0e0e0] flex items-center justify-center text-[9px] font-mono text-[#888]">
                    +{selectedCreatives.length - 6}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs font-mono text-[#888]"><strong className="text-[#1a1a1a]">{totalSelected}</strong> seleccionados</span>
                <button
                  onClick={() => setRoute('campaign')}
                  className="bg-[#1a1a1a] text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-[#333] transition-all flex items-center gap-1.5"
                >
                  Armar campaña <ArrowRight size={12} />
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {filtered.map((c) => (
              <CreativeCard
                key={c.id}
                creative={c}
                selected={!!selectedCreatives.find((x) => x.id === c.id)}
                onToggle={() => toggleCreative(c)}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-[#bbb] text-sm">
              Sin creativos para los filtros seleccionados.
            </div>
          )}
        </div>
      </div>

      {/* Agent bar */}
      <div className="bg-white border-t border-[#ebebeb] px-6 py-4 sticky bottom-0">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-7 h-7 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white text-xs font-mono font-semibold flex-shrink-0">R</div>
            <div className="text-sm text-[#555]">
              {totalSelected === 0
                ? <>Encontré <strong className="text-[#1a1a1a]">{allCreatives.length} creativos</strong>. Selecciona los que quieres usar en tu campaña.</>
                : <><strong className="text-[#1a1a1a]">{totalSelected} creativos</strong> listos. ¿Seguimos con la estructura de campaña?</>
              }
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {totalSelected > 0 && (
              <button
                onClick={() => setRoute('campaign')}
                className="bg-[#1a1a1a] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#333] transition-all flex items-center gap-2"
              >
                Confirmar y preparar lanzamiento <ArrowRight size={14} />
              </button>
            )}
            <button
              onClick={() => setRoute(userPath === 'with-product' ? 'product-intake' : 'discovery')}
              className="text-sm text-[#888] border border-[#e0e0e0] px-3 py-2 rounded-lg hover:border-[#ccc] transition-all"
            >
              ← Volver
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
