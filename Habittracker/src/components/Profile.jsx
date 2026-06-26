import React, { useMemo } from 'react'
import { useUser } from '../context/UserContext'

export default function Profile() {
  const { state } = useUser()

  const stats = useMemo(() => {
    const totalHabits = state.habits.length
    const completedHabits = state.habits.filter(h => h.completed).length
    const totalCompletions = state.habits.reduce((sum, h) => sum + (h.completions || 0), 0)
    return { totalHabits, completedHabits, totalCompletions }
  }, [state.habits])

  return (
    <div className="profile-card">
      <h3>Profile</h3>
      <p className="profile-line">
        <span>Username:</span>
        <strong>{state.user}</strong>
      </p>
      <p className="profile-line">
        <span>Total completed habits:</span>
        <strong>{stats.completedHabits}</strong>
      </p>
      <p className="profile-line">
        <span>Total habits created:</span>
        <strong>{stats.totalHabits}</strong>
      </p>
      <p className="profile-line">
        <span>Total completions:</span>
        <strong>{stats.totalCompletions}</strong>
      </p>
      <div className="profile-note">Keep tracking daily habits to grow your productivity.</div>
    </div>
  )
}
