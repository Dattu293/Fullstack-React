import React, { useMemo } from 'react'
import { useUser } from '../context/UserContext'

export default function Stats() {
  const { state } = useUser()
  const stats = useMemo(() => {
    const total = state.habits.length
    const completed = state.habits.filter(h => h.completed).length
    const pending = total - completed
    const totalCompletions = state.habits.reduce((s, h) => s + (h.completions || 0), 0)
    const completedToday = state.habits.filter(h => h.lastCompletedDate === new Date().toISOString().slice(0, 10)).length
    const progress = total ? Math.round((completed / total) * 100) : 0
    return { total, completed, pending, totalCompletions, completedToday, progress }
  }, [state.habits])

  return (
    <div className="stats">
      <h3>Dashboard Stats</h3>
      <div className="stat-grid">
        <div className="stat-card">
          <span>Total Habits</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="stat-card">
          <span>Completed Habits</span>
          <strong>{stats.completed}</strong>
        </div>
        <div className="stat-card">
          <span>Pending Habits</span>
          <strong>{stats.pending}</strong>
        </div>
        <div className="stat-card">
          <span>Completion Rate</span>
          <strong>{stats.progress}%</strong>
        </div>
      </div>
      <div className="stat-detail">Completed today: {stats.completedToday}</div>
      <div className="stat-detail">Total completions: {stats.totalCompletions}</div>
    </div>
  )
}
