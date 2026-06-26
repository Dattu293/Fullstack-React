import React, { useState, useCallback } from 'react'
import { useUser } from '../context/UserContext'

export default function Login({ onNavigate }) {
  const [name, setName] = useState('')
  const { dispatch, loadForUser } = useUser()

  const submit = useCallback(e => {
    e.preventDefault()
    if (!name.trim()) return
    dispatch({ type: 'SET_USER', payload: name.trim() })
    loadForUser(name.trim())
    onNavigate('dashboard')
  }, [name, dispatch, loadForUser, onNavigate])

  return (
    <div className="page center">
      <h2>Welcome</h2>
      <form onSubmit={submit} className="login-form">
        <input
          placeholder="Enter username"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <button type="submit">Enter</button>
      </form>
    </div>
  )
}
