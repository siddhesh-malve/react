import { HashRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import ClinicSetupPage from './pages/ClinicSetupPage'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/clinic-setup" element={<ClinicSetupPage />} />
      </Routes>
    </HashRouter>
  )
}
