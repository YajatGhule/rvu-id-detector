// App: the menu, the three routes and the footer.
// HashRouter keeps the route after the # sign (react/#/team), so it works from any folder
// and on GitHub Pages without any server setting.
import { HashRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import Results from './pages/Results.jsx'
import Team from './pages/Team.jsx'
import FrontEnd from './pages/FrontEnd.jsx'

export default function App() {
  return (
    <HashRouter>
      <NavBar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Results />} />
          <Route path="/team" element={<Team />} />
          <Route path="/frontend" element={<FrontEnd />} />
        </Routes>
      </main>
      <footer>
        <p className="mb-0">Web Technology mini project, RV University. This page is made with React.</p>
      </footer>
    </HashRouter>
  )
}
