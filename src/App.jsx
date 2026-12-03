import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CursorSpotlight from './components/CursorSpotlight.jsx'
import SellAppScript from './components/SellAppScript.jsx'
import HomePage from './pages/HomePage.jsx'
import TermsPage from './pages/TermsPage.jsx'
import PageVisitNotifier from './components/PageVisitNotifier.jsx'
import { PricingProvider } from './context/PricingContext.jsx'
import { PerformanceProvider } from './context/PerformanceContext.jsx'
import SeasonLayer from './components/season/SeasonLayer.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <PerformanceProvider>
      <PricingProvider>
      <PageVisitNotifier />
      <SeasonLayer />
      <CursorSpotlight />
      <SellAppScript />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
      </PricingProvider>
      </PerformanceProvider>
    </BrowserRouter>
  )
}
