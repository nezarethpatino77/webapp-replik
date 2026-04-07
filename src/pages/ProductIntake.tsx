import { useState } from 'react'
import { Upload, Link, ArrowRight, Loader2 } from 'lucide-react'
import { useAppStore } from '../store/appStore'

const CATEGORIES = ['Mascotas', 'Belleza', 'Hogar', 'Fitness', 'Gadgets', 'Moda', 'Bebés', 'Cocina', 'Jardín', 'Otro']
const MARKETS = ['Perú (PE)', 'México (MX)', 'Colombia (CO)', 'Argentina (AR)', 'Chile (CL)', 'España (ES)', 'LATAM', 'Global']

export default function ProductIntake() {
  const { productBrief, setProductBrief, setRoute } = useAppStore()
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)

  const canSubmit = productBrief.name.trim().length > 0

  const handleSubmit = () => {
    if (!canSubmit) return
    setLoading(true)
    // Simulate agent searching
    setTimeout(() => {
      setLoading(false)
      setRoute('creatives')
    }, 2200)
  }

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#f5f4f1] flex flex-col items-center justify-start px-6 py-10">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="mb-8 fade-in">
          <div className="text-xs font-mono text-[#aaa] uppercase tracking-widest mb-2">Brief del producto</div>
          <h1 className="text-2xl font-semibold text-[#1a1a1a] mb-2">¿Qué producto quieres testear?</h1>
          <p className="text-sm text-[#888]">
            Cuéntanos sobre tu producto. Replik buscará creativos y señales en múltiples fuentes.
          </p>
        </div>

        <div className="space-y-4 fade-in">
          {/* Product name */}
          <div className="bg-white rounded-xl border border-[#e0e0e0] p-5">
            <label className="text-xs font-mono text-[#aaa] uppercase tracking-widest block mb-3">
              Nombre del producto *
            </label>
            <input
              type="text"
              value={productBrief.name}
              onChange={(e) => setProductBrief({ name: e.target.value })}
              placeholder="Ej: Cepillo eléctrico limpiador para mascotas"
              className="w-full text-sm text-[#1a1a1a] bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-4 py-2.5 outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#ccc]"
            />
          </div>

          {/* Keywords + URL row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-[#e0e0e0] p-5">
              <label className="text-xs font-mono text-[#aaa] uppercase tracking-widest block mb-3">
                Keywords
              </label>
              <input
                type="text"
                value={productBrief.keywords}
                onChange={(e) => setProductBrief({ keywords: e.target.value })}
                placeholder="mascotas, cepillo, perros"
                className="w-full text-sm text-[#1a1a1a] bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-4 py-2.5 outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#ccc]"
              />
            </div>
            <div className="bg-white rounded-xl border border-[#e0e0e0] p-5">
              <label className="text-xs font-mono text-[#aaa] uppercase tracking-widest block mb-3 flex items-center gap-1.5">
                <Link size={11} /> URL del producto
              </label>
              <input
                type="url"
                value={productBrief.url}
                onChange={(e) => setProductBrief({ url: e.target.value })}
                placeholder="https://tu-tienda.com/producto"
                className="w-full text-sm text-[#1a1a1a] bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-4 py-2.5 outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#ccc]"
              />
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl border border-[#e0e0e0] p-5">
            <label className="text-xs font-mono text-[#aaa] uppercase tracking-widest block mb-3">
              Descripción corta
            </label>
            <textarea
              value={productBrief.description}
              onChange={(e) => setProductBrief({ description: e.target.value })}
              rows={3}
              placeholder="Describe brevemente el producto, qué hace y para quién es..."
              className="w-full text-sm text-[#1a1a1a] bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-4 py-2.5 outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#ccc] resize-none"
            />
          </div>

          {/* Category + Market row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-[#e0e0e0] p-5">
              <label className="text-xs font-mono text-[#aaa] uppercase tracking-widest block mb-3">
                Categoría / Nicho
              </label>
              <select
                value={productBrief.category}
                onChange={(e) => setProductBrief({ category: e.target.value })}
                className="w-full text-sm text-[#1a1a1a] bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-4 py-2.5 outline-none focus:border-[#1a1a1a] transition-colors"
              >
                <option value="">Seleccionar...</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="bg-white rounded-xl border border-[#e0e0e0] p-5">
              <label className="text-xs font-mono text-[#aaa] uppercase tracking-widest block mb-3">
                Mercado objetivo
              </label>
              <select
                value={productBrief.market}
                onChange={(e) => setProductBrief({ market: e.target.value })}
                className="w-full text-sm text-[#1a1a1a] bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-4 py-2.5 outline-none focus:border-[#1a1a1a] transition-colors"
              >
                <option value="">Seleccionar...</option>
                {MARKETS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
          </div>

          {/* Competitor URL */}
          <div className="bg-white rounded-xl border border-[#e0e0e0] p-5">
            <label className="text-xs font-mono text-[#aaa] uppercase tracking-widest block mb-3">
              URL de competidor (opcional)
            </label>
            <input
              type="url"
              value={productBrief.competitorUrl}
              onChange={(e) => setProductBrief({ competitorUrl: e.target.value })}
              placeholder="https://competidor.com/producto"
              className="w-full text-sm text-[#1a1a1a] bg-[#f5f4f1] border border-[#e0e0e0] rounded-lg px-4 py-2.5 outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#ccc]"
            />
          </div>

          {/* Image upload */}
          <div
            onDragEnter={() => setDragging(true)}
            onDragLeave={() => setDragging(false)}
            onDrop={() => setDragging(false)}
            className={`bg-white rounded-xl border-2 border-dashed p-8 text-center transition-all cursor-pointer ${
              dragging ? 'border-[#1a1a1a] bg-[#f5f4f1]' : 'border-[#e0e0e0] hover:border-[#ccc]'
            }`}
          >
            <Upload size={20} className="text-[#ccc] mx-auto mb-3" />
            <div className="text-sm text-[#888]">Sube fotos del producto</div>
            <div className="text-xs text-[#bbb] mt-1">PNG, JPG hasta 10MB · arrastra o haz click</div>
          </div>

          {/* Agent message */}
          <div className="bg-white rounded-xl border border-[#e0e0e0] p-4 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white text-xs font-mono font-semibold flex-shrink-0 mt-0.5">R</div>
            <div className="text-sm text-[#555] leading-relaxed">
              Con esta información buscaré creativos en <strong className="text-[#1a1a1a]">TikTok, Facebook, Kalodata, Minea y FastMoss</strong>. Te mostraré los videos más relevantes agrupados por plataforma y ángulo.
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || loading}
            className={`w-full py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all ${
              canSubmit && !loading
                ? 'bg-[#1a1a1a] text-white hover:bg-[#333]'
                : 'bg-[#f0f0f0] text-[#bbb] cursor-not-allowed'
            }`}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Buscando creativos...
              </>
            ) : (
              <>
                Buscar creativos y señales <ArrowRight size={15} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
