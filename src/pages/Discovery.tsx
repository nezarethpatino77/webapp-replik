import { useState } from 'react'
import { Search, SlidersHorizontal, ArrowRight, TrendingUp, CheckCircle2 } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'
import { useAppStore } from '../store/appStore'
import { DISCOVERY_PRODUCTS, type ProductCandidate } from '../data/mock'

const NICHES = ['Todos', 'Mascotas', 'Belleza', 'Hogar', 'Fitness', 'Gadgets']
const MARKETS = ['Todos', 'PE', 'MX', 'CO', 'AR', 'CL']

function ScoreBar({ value, color = '#22c55e' }: { value: number; color?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-mono text-[#888] w-6">{value}</span>
    </div>
  )
}

function MiniChart({ data }: { data: number[] }) {
  const chartData = data.map((v, i) => ({ i, v }))
  return (
    <ResponsiveContainer width="100%" height={36}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="v"
          stroke="#22c55e"
          strokeWidth={1.5}
          dot={false}
        />
        <Tooltip
          contentStyle={{ display: 'none' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

function ProductCard({ product, selected, onToggle, onViewCreatives }: {
  product: ProductCandidate
  selected: boolean
  onToggle: () => void
  onViewCreatives: () => void
}) {
  const [expanded, setExpanded] = useState(false)

  const scoreColor = (v: number) => v >= 80 ? '#22c55e' : v >= 60 ? '#f59e0b' : '#f87171'

  return (
    <div className={`bg-white rounded-xl border transition-all fade-in ${
      selected ? 'border-[#1a1a1a] shadow-sm' : 'border-[#e0e0e0] hover:border-[#ccc]'
    }`}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Image */}
          <img
            src={product.image}
            alt={product.name}
            className="w-14 h-14 rounded-lg object-cover flex-shrink-0 bg-[#f5f4f1]"
          />

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-sm font-medium text-[#1a1a1a] leading-snug">{product.name}</h3>
              <div
                className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-sm font-semibold font-mono border"
                style={{
                  backgroundColor: product.overall_score >= 80 ? '#dcfce7' : product.overall_score >= 65 ? '#fef9c3' : '#fee2e2',
                  borderColor: product.overall_score >= 80 ? '#bbf7d0' : product.overall_score >= 65 ? '#fde68a' : '#fca5a5',
                  color: product.overall_score >= 80 ? '#16a34a' : product.overall_score >= 65 ? '#d97706' : '#dc2626',
                }}
              >
                {product.overall_score}
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap mb-2">
              <span className="text-xs font-mono text-[#aaa]">{product.category}</span>
              <span className="text-[#e0e0e0]">·</span>
              <span className="text-xs font-mono text-[#aaa]">{product.market}</span>
            </div>

            {/* Source badges */}
            <div className="flex items-center gap-1 flex-wrap mb-3">
              {product.sources_detected.map((s) => (
                <span key={s} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#f5f4f1] text-[#888] border border-[#ebebeb]">
                  {s}
                </span>
              ))}
            </div>

            {/* Mini chart + trend */}
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <MiniChart data={product.growth_data} />
              </div>
              <div className="flex items-center gap-1 text-xs text-[#22c55e] font-mono">
                <TrendingUp size={11} />
                {product.trend_score}%
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <p className="text-xs text-[#888] leading-relaxed mt-3 border-t border-[#f5f5f5] pt-3">
          {product.summary_reason}
        </p>

        {/* Stats row */}
        <div className="flex items-center gap-4 mt-3 pb-3 border-b border-[#f5f5f5]">
          {product.stats.map((s) => (
            <div key={s.label}>
              <div className="text-sm font-semibold font-mono text-[#1a1a1a]">{s.value}</div>
              <div className="text-[10px] text-[#aaa]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Expanded scores */}
        {expanded && (
          <div className="mt-3 space-y-2 fade-in">
            <div>
              <div className="flex justify-between text-[10px] font-mono text-[#aaa] mb-1">
                <span>DEMANDA</span>
              </div>
              <ScoreBar value={product.demand_score} color="#22c55e" />
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-mono text-[#aaa] mb-1">
                <span>SATURACIÓN</span>
              </div>
              <ScoreBar value={product.saturation_score} color={product.saturation_score < 40 ? '#22c55e' : '#f59e0b'} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#aaa] mb-1">MARGEN</div>
              <ScoreBar value={product.margin_score} color="#3b82f6" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#aaa] mb-1">FIT DE MERCADO</div>
              <ScoreBar value={product.market_fit_score} color="#8b5cf6" />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-[#888] hover:text-[#1a1a1a] transition-colors font-mono border border-[#f0f0f0] px-2.5 py-1.5 rounded-lg hover:border-[#ccc]"
          >
            {expanded ? 'Menos' : 'Ver análisis'}
          </button>
          <button
            onClick={onViewCreatives}
            className="text-xs text-[#888] hover:text-[#1a1a1a] transition-colors font-mono border border-[#f0f0f0] px-2.5 py-1.5 rounded-lg hover:border-[#ccc]"
          >
            Ver creativos
          </button>
          <button
            onClick={onToggle}
            className={`ml-auto flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
              selected
                ? 'bg-[#1a1a1a] text-white'
                : 'bg-[#f5f4f1] text-[#555] hover:bg-[#1a1a1a] hover:text-white'
            }`}
          >
            {selected ? (
              <><CheckCircle2 size={12} /> Seleccionado</>
            ) : (
              'Seleccionar para test'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Discovery() {
  const { selectedProducts, toggleProduct, setRoute } = useAppStore()
  const [search, setSearch] = useState('')
  const [niche, setNiche] = useState('Todos')
  const [market, setMarket] = useState('Todos')
  const [sortBy, setSortBy] = useState('overall_score')

  const filtered = DISCOVERY_PRODUCTS
    .filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
      if (niche !== 'Todos' && p.category !== niche) return false
      if (market !== 'Todos' && !p.market.includes(market)) return false
      return true
    })
    .sort((a, b) => (b as any)[sortBy] - (a as any)[sortBy])

  const validated = DISCOVERY_PRODUCTS.filter((p) => p.sources_detected.length >= 3).length
  const lowSat = DISCOVERY_PRODUCTS.filter((p) => p.saturation_score < 30).length
  const highFit = DISCOVERY_PRODUCTS.filter((p) => p.market_fit_score > 85).length

  const handleViewCreatives = (p: ProductCandidate) => {
    if (!selectedProducts.find((x) => x.id === p.id)) {
      toggleProduct(p)
    }
    setRoute('creatives')
  }

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#f5f4f1]">
      {/* Header */}
      <div className="bg-white border-b border-[#ebebeb] px-6 py-5 sticky top-[52px] z-40">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-lg font-semibold text-[#1a1a1a] mb-1">Oportunidades para testear</h1>
              <p className="text-sm text-[#888]">Productos detectados y priorizados con múltiples fuentes</p>
            </div>
            {selectedProducts.length > 0 && (
              <button
                onClick={() => setRoute('creatives')}
                className="bg-[#1a1a1a] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#333] transition-all flex items-center gap-2 flex-shrink-0"
              >
                Ver creativos ({selectedProducts.length}) <ArrowRight size={14} />
              </button>
            )}
          </div>

          {/* Summary chips */}
          <div className="flex items-center gap-2 flex-wrap mb-4">
            <div className="bg-[#f5f4f1] border border-[#e8e8e8] rounded-lg px-3 py-1.5 text-xs font-mono text-[#555]">
              <span className="font-semibold text-[#1a1a1a]">{DISCOVERY_PRODUCTS.length}</span> oportunidades detectadas hoy
            </div>
            <div className="bg-[#dcfce7] border border-[#bbf7d0] rounded-lg px-3 py-1.5 text-xs font-mono text-[#16a34a]">
              <span className="font-semibold">{validated}</span> validadas en múltiples fuentes
            </div>
            <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-lg px-3 py-1.5 text-xs font-mono text-[#3b82f6]">
              <span className="font-semibold">{lowSat}</span> con baja saturación
            </div>
            <div className="bg-[#f5f3ff] border border-[#ddd6fe] rounded-lg px-3 py-1.5 text-xs font-mono text-[#8b5cf6]">
              <span className="font-semibold">{highFit}</span> con fit alto para tu mercado
            </div>
          </div>

          {/* Search + filters */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#bbb]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar productos..."
                className="w-full text-sm bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg pl-9 pr-4 py-2 outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#bbb]"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-[#bbb]" />
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="text-sm bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-3 py-2 outline-none focus:border-[#1a1a1a] transition-colors text-[#555]"
              >
                {NICHES.map((n) => <option key={n}>{n}</option>)}
              </select>
              <select
                value={market}
                onChange={(e) => setMarket(e.target.value)}
                className="text-sm bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-3 py-2 outline-none focus:border-[#1a1a1a] transition-colors text-[#555]"
              >
                {MARKETS.map((m) => <option key={m}>{m}</option>)}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-3 py-2 outline-none focus:border-[#1a1a1a] transition-colors text-[#555]"
              >
                <option value="overall_score">Score general</option>
                <option value="demand_score">Demanda</option>
                <option value="trend_score">Tendencia</option>
                <option value="margin_score">Margen</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-5xl mx-auto px-6 py-6">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-[#bbb] text-sm">Sin resultados para los filtros seleccionados.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                selected={!!selectedProducts.find((x) => x.id === p.id)}
                onToggle={() => toggleProduct(p)}
                onViewCreatives={() => handleViewCreatives(p)}
              />
            ))}
          </div>
        )}

        {/* Agent message at bottom */}
        {selectedProducts.length > 0 && (
          <div className="mt-6 bg-white rounded-xl border border-[#e0e0e0] p-4 flex items-start gap-3 fade-in">
            <div className="w-7 h-7 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white text-xs font-mono font-semibold flex-shrink-0 mt-0.5">R</div>
            <div className="flex-1">
              <div className="text-sm text-[#555] leading-relaxed mb-3">
                Seleccionaste <strong className="text-[#1a1a1a]">{selectedProducts.length} producto{selectedProducts.length > 1 ? 's' : ''}</strong>. Ya tengo creativos listos para mostrarlos.
              </div>
              <button
                onClick={() => setRoute('creatives')}
                className="bg-[#1a1a1a] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#333] transition-all flex items-center gap-2"
              >
                Ver creativos encontrados <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
