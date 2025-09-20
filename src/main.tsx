import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Overview from './pages/Overview'
import Upload from './pages/Upload'
import TablePage from './pages/TablePage'
import Trends from './pages/Trends'
import './index.css'
import s from './app.module.css'

const qc = new QueryClient()

function NavItem({ to, children }: { to: string; children: React.ReactNode }){
  return <NavLink to={to} className={({isActive})=> s.navLink + ' ' + (isActive? s.navLinkActive : '')}>{children}</NavLink>
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <header className={s.header}>
          <div className={'container ' + s.headerInner}>
            <Link to="/" className={s.brand}>LabTrack</Link>
            <nav className={s.nav}>
              <NavItem to="/">Обзор</NavItem>
              <NavItem to="/upload">Импорт</NavItem>
              <NavItem to="/table">Таблица</NavItem>
              <NavItem to="/trends">Тренды</NavItem>
            </nav>
          </div>
        </header>
        <main className={'container ' + s.main}>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/table" element={<TablePage />} />
            <Route path="/trends" element={<Trends />} />
          </Routes>
        </main>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
)
