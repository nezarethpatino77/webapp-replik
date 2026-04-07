import { useAppStore } from './store/appStore'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import ProductIntake from './pages/ProductIntake'
import Discovery from './pages/Discovery'
import Creatives from './pages/Creatives'
import Campaign from './pages/Campaign'
import Success from './pages/Success'

export default function App() {
  const route = useAppStore((s) => s.route)

  const renderPage = () => {
    switch (route) {
      case 'landing':      return <Landing />
      case 'onboarding':   return <Onboarding />
      case 'product-intake': return <ProductIntake />
      case 'discovery':    return <Discovery />
      case 'creatives':    return <Creatives />
      case 'campaign':     return <Campaign />
      case 'success':      return <Success />
      default:             return <Landing />
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f4f1]">
      <Navbar />
      {renderPage()}
    </div>
  )
}
