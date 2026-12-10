import { NavLink, Route, Routes } from 'react-router-dom'
import StudentListPage from './pages/StudentListPage.jsx'
import FavouriteStudentsPage from './pages/FavouriteStudentsPage.jsx'

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div>
          <p className="eyebrow">React Router &amp; useContext</p>
          <h1>Favourite Student List</h1>
        </div>
        <nav className="nav">
          <NavLink to="/" end>
            Student List
          </NavLink>
          <NavLink to="/favourites">Favourite Students</NavLink>
        </nav>
      </header>

      <main className="page">
        <Routes>
          <Route path="/" element={<StudentListPage />} />
          <Route path="/favourites" element={<FavouriteStudentsPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
