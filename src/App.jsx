
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import JoinQueue from './pages/JoinQueue'
import SearchToken from './pages/SearchToken'
import QueueManagement from './pages/QueueManagement'
import Receptionist from './pages/Receptionist'

function App() {
  return (
    <>
      <Navbar />

      <main className="page-container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/join" element={<JoinQueue />} />
          <Route path="/search" element={<SearchToken />} />
          <Route path="/manage" element={<QueueManagement />} />
          <Route path="/receptionist" element={<Receptionist />} />
        </Routes>
      </main>
    </>
  )
}

export default App
