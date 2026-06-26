import React from 'react'
import { useUser } from '../context/UserContext'

export default function Nav({ page, onNavigate }) {
  const { state, dispatch } = useUser()
  const user = state.user

  return (
    <header className="nav">
      <div className="brand">HabitTracker</div>
      <nav>
        <button onClick={() => onNavigate('dashboard')} className={page === 'dashboard' ? 'active' : ''}>Dashboard</button>
        <button onClick={() => onNavigate('profile')} className={page === 'profile' ? 'active' : ''}>Profile</button>
      </nav>
      <div className="user">
        {user && <span>{user}</span>}
        <button onClick={() => { dispatch({ type: 'RESET' }); onNavigate('login') }}>Logout</button>
      </div>
    </header>
  )
}
