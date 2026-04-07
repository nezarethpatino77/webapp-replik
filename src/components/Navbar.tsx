import { useAppStore } from '../store/appStore'

const STEPS = [
  { key: 'onboarding', label: 'Ruta' },
  { key: 'discovery', label: 'Oportunidades' },
  { key: 'product-intake', label: 'Producto' },
  { key: 'creatives', label: 'Creativos' },
  { key: 'campaign', label: 'Lanzar' },
]

const ROUTE_ORDER = ['onboarding', 'discovery', 'product-intake', 'creatives', 'campaign', 'success']

export default function Navbar() {
  const { route, setRoute, userPath, selectedProducts, selectedCreatives } = useAppStore()

  if (route === 'landing') return null

  const currentIdx = ROUTE_ORDER.indexOf(route)

  // Build steps based on user path
  const steps = userPath === 'with-product'
    ? [STEPS[0], STEPS[2], STEPS[3], STEPS[4]]
    : [STEPS[0], STEPS[1], STEPS[3], STEPS[4]]

  const getStepIdx = (stepKey: string) => {
    if (userPath === 'with-product') {
      return ['onboarding', 'product-intake', 'creatives', 'campaign'].indexOf(stepKey)
    }
    return ['onboarding', 'discovery', 'creatives', 'campaign'].indexOf(stepKey)
  }

  const currentStepIdx = steps.findIndex(s => s.key === route)

  const sessionLabel = userPath === 'with-product'
    ? selectedCreatives.length > 0 ? `${selectedCreatives.length} creativos listos` : 'Con producto'
    : selectedProducts.length > 0 ? `${selectedProducts.length} productos · ${selectedCreatives.length} creativos` : 'Discovery'

  return (
    <nav className="bg-white border-b border-[#ebebeb] h-13 flex items-center px-5 gap-0 sticky top-0 z-50">
      <button
        onClick={() => setRoute('landing')}
        className="font-mono text-sm font-medium text-[#1a1a1a] mr-7 hover:opacity-70 transition-opacity flex-shrink-0"
      >
        replik<span className="text-[#22c55e]">.</span>ai
      </button>

      {/* Steps */}
      {userPath && (
        <div className="flex items-center flex-1">
          {steps.map((step, i) => {
            const stepIdx = getStepIdx(step.key)
            const isDone = currentStepIdx > i
            const isActive = step.key === route || (route === 'success' && step.key === 'campaign')
            return (
              <button
                key={step.key}
                onClick={() => isDone || isActive ? setRoute(step.key as any) : undefined}
                className={`flex items-center gap-1.5 px-3 h-13 text-xs border-b-2 transition-all cursor-default ${
                  isActive
                    ? 'text-[#1a1a1a] border-[#1a1a1a] font-medium'
                    : isDone
                    ? 'text-[#888] border-transparent hover:text-[#1a1a1a] cursor-pointer'
                    : 'text-[#bbb] border-transparent'
                }`}
              >
                <span className={`w-[18px] h-[18px] rounded-full text-[10px] flex items-center justify-center font-mono flex-shrink-0 ${
                  isActive ? 'bg-[#1a1a1a] text-white' : isDone ? 'bg-[#dcfce7] text-[#16a34a]' : 'bg-[#f0f0f0] text-[#bbb]'
                }`}>
                  {isDone ? '✓' : i + 1}
                </span>
                {step.label}
              </button>
            )
          })}
        </div>
      )}

      {/* Session pill */}
      {userPath && (
        <div className="ml-auto flex items-center gap-1.5 bg-[#f5f4f1] border border-[#e8e8e8] rounded-full px-3 py-1 text-xs text-[#888] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] live-dot relative pulse-ring" />
          {sessionLabel}
        </div>
      )}
    </nav>
  )
}
