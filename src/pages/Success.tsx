import { CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react'
import { useAppStore } from '../store/appStore'

export default function Success() {
  const { campaign, selectedProducts, selectedCreatives, reset } = useAppStore()

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#f5f4f1] flex items-center justify-center px-6 py-16">
      <div className="text-center max-w-sm fade-in">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-[#dcfce7] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={28} className="text-[#16a34a]" />
        </div>

        <h1 className="text-2xl font-semibold text-[#1a1a1a] mb-3">Campaña creada</h1>
        <p className="text-sm text-[#888] leading-relaxed mb-8">
          El agente está ejecutando la campaña <strong className="text-[#555]">"{campaign.name}"</strong> en {campaign.platform}. Te notificaremos cuando esté activa.
        </p>

        {/* Summary card */}
        <div className="bg-white rounded-xl border border-[#e0e0e0] p-5 mb-6 text-left">
          <div className="text-[10px] font-mono text-[#aaa] uppercase tracking-widest mb-4">Resumen</div>
          <div className="space-y-2.5">
            {[
              { label: 'Plataforma', value: campaign.platform },
              { label: 'Objetivo', value: campaign.objective },
              { label: 'Presupuesto', value: `S/ ${campaign.budget}/día` },
              { label: 'Productos', value: `${selectedProducts.length || 1} producto${selectedProducts.length > 1 ? 's' : ''}` },
              { label: 'Creativos', value: `${selectedCreatives.length} creativos` },
              { label: 'Estado', value: '🟢 Activa' },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <span className="text-xs text-[#888]">{row.label}</span>
                <span className="text-xs font-medium text-[#1a1a1a] font-mono">{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={reset}
            className="bg-[#1a1a1a] text-white font-medium px-6 py-3 rounded-xl hover:bg-[#333] transition-all flex items-center justify-center gap-2 text-sm"
          >
            Nuevo test <ArrowRight size={14} />
          </button>
          <button
            onClick={reset}
            className="text-[#888] text-sm flex items-center justify-center gap-2 hover:text-[#1a1a1a] transition-colors"
          >
            <RotateCcw size={13} /> Volver al inicio
          </button>
        </div>
      </div>
    </div>
  )
}
