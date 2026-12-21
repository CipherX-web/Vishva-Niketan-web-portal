import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import FounderPage from './pages/FounderPage'
import HistoryPage from './pages/HistoryPage'
import TrustPage from './pages/TrustPage'
import PeoplePage from './pages/PeoplePage'
import CentrePage from './pages/CentrePage'
import ProgrammesPage from './pages/ProgrammesPage'
import ConnectPage from './pages/ConnectPage'
import ResourcesPage from './pages/ResourcesPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="about/founder" element={<FounderPage />} />
          <Route path="about/history" element={<HistoryPage />} />
          <Route path="about/trust" element={<TrustPage />} />
          <Route path="about/people" element={<PeoplePage />} />
          <Route path="centre" element={<CentrePage />} />
          <Route path="programmes" element={<ProgrammesPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="connect" element={<ConnectPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
