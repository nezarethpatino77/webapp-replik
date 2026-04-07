import { useState } from 'react'
import { ChevronDown, ChevronRight, Rocket, ArrowLeft, GripVertical } from 'lucide-react'
import { useAppStore } from '../store/appStore'
import { DISCOVERY_PRODUCTS } from '../data/mock'

const STRATEGIES = [
  {
    id: 'multi-product',
    label: '1 campaña · 1 conjunto por producto',
    desc: 'Cada producto tiene su propio ad set. Ideal para comparar productos entre sí.',
    example: ['Ad Set 1: Producto A', 'Ad Set 2: Producto B', 'Ad Set 3: Producto C'],
  },
  {
    id: 'multi-angle',
    label: '1 producto · múltiples ángulos',
    desc: 'Un solo producto testeado con diferentes ángulos creativos.',
    example: ['Ad Set 1: Problema/Solución', 'Ad Set 2: Demostración', 'Ad Set 3: Testimonial'],
  },
  {
    id: 'multi-creative',
    label: '1 conjunto · múltiples creativos',
    desc: 'Todos los creativos dentro de un mismo ad set. Facebook optimiza solo.',
    example: ['Ad Set 1 → Creativo A, B, C, D'],
  },
  {
    id: 'batch',
    label: 'Multi-product batch',
    desc: 'Múltiples campañas para testear todo en paralelo.',
    example: ['Campaign A: Producto X', 'Campaign B: Producto Y'],
  },
]

const PLATFORMS = ['Meta Ads', 'TikTok Ads', 'Google Ads']
const OBJECTIVES = ['Conversiones', 'Tráfico', 'Alcance', 'Interacción', 'Generación de leads']

function AdSetBlock({ name, creatives, budget, onBudgetChange }: {
  name: string
  creatives: string[]
  budget: string
  onBudgetChange: (v: string) => void
}) {
  const [open, setOpen] = useState(true)

  return (
    <div className="fade-in">
      <div className="w-0.5 bg-[#f0f0f0] ml-4 h-2" />
      <div className="bg-white border border-[#e0e0e0] rounded-xl overflow-hidden">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#fafafa] transition-colors text-left"
        >
          <GripVertical size={14} className="text-[#ddd] flex-shrink-0" />
          <div className="flex items-center gap-2 flex-1">
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border bg-[#fef9c3] border-[#fde68a] text-[#d97706]">AD SET</span>
            <span className="text-sm font-medium text-[#1a1a1a]">{name}</span>
          </div>
          <span className="text-xs font-mono text-[#888]">S/ {budget}/día</span>
          <ChevronDown size={14} className={`text-[#bbb] transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="border-t border-[#f0f0f0] px-4 py-4 space-y-4 fade-in">
            {/* Config grid */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-1.5">Presupuesto/día</div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-[#888]">S/</span>
                  <input
                    type="number"
                    value={budget}
                    onChange={(e) => onBudgetChange(e.target.value)}
                    className="text-sm font-mono text-[#1a1a1a] border border-[#e0e0e0] rounded-lg px-2.5 py-1.5 w-20 bg-[#fafafa] outline-none focus:border-[#1a1a1a]"
                  />
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-1.5">Audiencia</div>
                <div className="text-sm text-[#555]">PE · 25–45 · Intereses</div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-1.5">Placement</div>
                <div className="text-sm text-[#555]">Automático</div>
              </div>
            </div>

            {/* Creatives */}
            <div>
              <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-2">
                ANUNCIOS ({creatives.length})
              </div>
              <div className="flex gap-2 flex-wrap">
                {creatives.map((src, i) => (
                  <div key={i} className="border border-[#e0e0e0] rounded-lg overflow-hidden w-12 flex flex-col">
                    <img src={src} alt="" className="w-full aspect-[9/16] object-cover bg-[#f5f4f1]" />
                    <div className="text-[8px] font-mono text-[#bbb] px-1 py-0.5 bg-[#fafafa] border-t border-[#f0f0f0] text-center">
                      AD {String(i + 1).padStart(2, '0')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Campaign() {
  const { campaign, setCampaign, selectedProducts, selectedCreatives, productBrief, userPath, setRoute } = useAppStore()
  const [launching, setLaunching] = useState(false)
  const [adSetBudgets, setAdSetBudgets] = useState<Record<number, string>>({})

  // Build ad sets based on strategy
  const products = userPath === 'with-product'
    ? [{ id: 'custom', name: productBrief.name || 'Mi producto', image: '' }]
    : selectedProducts.map((p) => {
        const full = DISCOVERY_PRODUCTS.find((x) => x.id === p.id)
        return { id: p.id, name: p.name, image: full?.image || '' }
      })

  const adSets = (() => {
    const strategy = campaign.strategy
    if (strategy === 'multi-product') {
      return products.map((p) => ({
        name: p.name.length > 35 ? p.name.substring(0, 35) + '…' : p.name,
        creatives: selectedCreatives.slice(0, 3).map((c) => c.thumbnail),
      }))
    }
    if (strategy === 'multi-angle') {
      return ['Problema/Solución', 'Demostración', 'Testimonial'].map((angle) => ({
        name: `${products[0]?.name?.substring(0, 20) || 'Producto'} — ${angle}`,
        creatives: selectedCreatives.slice(0, 2).map((c) => c.thumbnail),
      }))
    }
    if (strategy === 'multi-creative') {
      return [{
        name: products[0]?.name?.substring(0, 35) || 'Producto',
        creatives: selectedCreatives.slice(0, 5).map((c) => c.thumbnail),
      }]
    }
    // batch
    return products.map((p) => ({
      name: `Campaign — ${p.name.substring(0, 25)}`,
      creatives: selectedCreatives.slice(0, 2).map((c) => c.thumbnail),
    }))
  })()

  const totalBudget = adSets.reduce((sum, _, i) => sum + Number(adSetBudgets[i] || campaign.budget), 0)

  const handleLaunch = () => {
    setLaunching(true)
    setTimeout(() => {
      setLaunching(false)
      setRoute('success')
    }, 2500)
  }

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#f5f4f1] flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-6">
        {/* Campaign header card */}
        <div className="bg-white rounded-xl border border-[#e0e0e0] p-5 mb-2 fade-in">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border bg-[#eff6ff] border-[#bfdbfe] text-[#3b82f6]">CAMPAIGN</span>
            <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest">Configuración</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-1.5">Nombre</div>
              <input
                value={campaign.name}
                onChange={(e) => setCampaign({ name: e.target.value })}
                className="text-sm font-medium text-[#1a1a1a] border border-[#e0e0e0] rounded-lg px-3 py-1.5 w-full bg-[#fafafa] outline-none focus:border-[#1a1a1a] font-mono"
              />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-1.5">Plataforma</div>
              <select
                value={campaign.platform}
                onChange={(e) => setCampaign({ platform: e.target.value })}
                className="text-sm text-[#555] border border-[#e0e0e0] rounded-lg px-3 py-1.5 w-full bg-[#fafafa] outline-none focus:border-[#1a1a1a]"
              >
                {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-1.5">Objetivo</div>
              <select
                value={campaign.objective}
                onChange={(e) => setCampaign({ objective: e.target.value })}
                className="text-sm text-[#555] border border-[#e0e0e0] rounded-lg px-3 py-1.5 w-full bg-[#fafafa] outline-none focus:border-[#1a1a1a]"
              >
                {OBJECTIVES.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-1.5">Presupuesto base/día</div>
              <div className="flex items-center gap-1">
                <span className="text-xs text-[#888]">S/</span>
                <input
                  type="number"
                  value={campaign.budget}
                  onChange={(e) => setCampaign({ budget: e.target.value })}
                  className="text-sm font-mono text-[#1a1a1a] border border-[#e0e0e0] rounded-lg px-2.5 py-1.5 w-20 bg-[#fafafa] outline-none focus:border-[#1a1a1a]"
                />
              </div>
            </div>
          </div>

          {/* Strategy selector */}
          <div>
            <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-3">Estructura de testeo</div>
            <div className="grid grid-cols-2 gap-2">
              {STRATEGIES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setCampaign({ strategy: s.id })}
                  className={`text-left p-3 rounded-xl border transition-all ${
                    campaign.strategy === s.id
                      ? 'border-[#1a1a1a] bg-[#fafafa]'
                      : 'border-[#e0e0e0] hover:border-[#ccc]'
                  }`}
                >
                  <div className="text-xs font-medium text-[#1a1a1a] mb-1 leading-snug">{s.label}</div>
                  <div className="text-[10px] text-[#aaa] leading-relaxed">{s.desc}</div>
                  {campaign.strategy === s.id && (
                    <div className="mt-2 space-y-0.5 fade-in">
                      {s.example.map((e, i) => (
                        <div key={i} className="text-[10px] font-mono text-[#888] flex items-center gap-1.5">
                          <ChevronRight size={9} className="text-[#ccc]" /> {e}
                        </div>
                      ))}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Campaign tree */}
        <div className="space-y-0 mt-4">
          {adSets.map((set, i) => (
            <AdSetBlock
              key={i}
              name={set.name}
              creatives={set.creatives.length > 0 ? set.creatives : []}
              budget={adSetBudgets[i] || campaign.budget}
              onBudgetChange={(v) => setAdSetBudgets((prev) => ({ ...prev, [i]: v }))}
            />
          ))}
        </div>

        {/* Selected creatives preview */}
        {selectedCreatives.length > 0 && (
          <div className="mt-4 bg-white rounded-xl border border-[#e0e0e0] p-4 fade-in">
            <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-3">
              CREATIVOS SELECCIONADOS ({selectedCreatives.length})
            </div>
            <div className="flex gap-2 flex-wrap">
              {selectedCreatives.map((c) => (
                <div key={c.id} className="relative group">
                  <img src={c.thumbnail} alt="" className="w-10 h-14 rounded-lg object-cover bg-[#f5f4f1] border border-[#e0e0e0]" />
                  <div className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#22c55e] hidden group-hover:flex items-center justify-center">
                    <span className="text-[8px] text-white font-mono">✓</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Launch footer */}
      <div className="bg-white border-t border-[#ebebeb] px-6 py-4 sticky bottom-0">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => setRoute('creatives')}
            className="text-sm text-[#888] border border-[#e0e0e0] px-3 py-2 rounded-lg hover:border-[#ccc] transition-all flex items-center gap-2"
          >
            <ArrowLeft size={14} /> Creativos
          </button>
          <div className="flex-1 text-sm font-mono text-[#aaa]">
            <strong className="text-[#1a1a1a]">{adSets.length}</strong> ad sets ·{' '}
            <strong className="text-[#1a1a1a]">{selectedCreatives.length}</strong> creativos ·{' '}
            <strong className="text-[#1a1a1a]">S/ {totalBudget}</strong>/día total
          </div>
          <button
            onClick={handleLaunch}
            disabled={launching}
            className="bg-[#1a1a1a] text-white font-medium px-6 py-2.5 rounded-xl hover:bg-[#333] transition-all flex items-center gap-2 text-sm disabled:opacity-60"
          >
            {launching ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Enviando al agente...
              </>
            ) : (
              <>
                <Rocket size={15} /> Crear campaña y lanzar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
