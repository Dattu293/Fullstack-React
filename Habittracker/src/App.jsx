import React, { useState, useEffect } from 'react'
import './App.css'
import { UserProvider, useUser } from './context/UserContext'
import Login from './components/Login'
import Nav from './components/Nav'
import Habits from './components/Habits'
import Stats from './components/Stats'
import Profile from './components/Profile'

function InnerApp() {
  const { state } = useUser()
  const [page, setPage] = useState('login')

  useEffect(() => {
    setPage(state.user ? 'dashboard' : 'login')
  }, [state.user])

  return (
    <div className="app-root">
      {state.user && <Nav page={page} onNavigate={setPage} />}
      <main>
        {!state.user && <Login onNavigate={setPage} />}
        {state.user && page === 'dashboard' && (
          <div className="page">
            <h2>Dashboard</h2>
            <Stats />
            <Habits />
          </div>
        )}
        {state.user && page === 'profile' && (
          <div className="page">
            <Profile />
          </div>
        )}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <UserProvider>
      <InnerApp />
    </UserProvider>
  )
}
