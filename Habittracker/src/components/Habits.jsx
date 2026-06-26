import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react'
import { useUser } from '../context/UserContext'

function generateId() {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

function HabitItem({ habit, onToggle, onDelete }) {
  return (
    <li className={`habit ${habit.completed ? 'done' : ''}`}>
      <div>
        <strong>{habit.title}</strong>
        <div className="meta">Completions: {habit.completions || 0}</div>
      </div>
      <div className="actions">
        <button onClick={() => onToggle(habit.id)}>{habit.completed ? 'Unmark' : 'Complete'}</button>
        <button onClick={() => onDelete(habit.id)}>Delete</button>
      </div>
    </li>
  )
}

export default function Habits() {
  const { state, dispatch } = useUser()
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const add = useCallback(
    e => {
      e.preventDefault()
      const t = text.trim()
      if (!t) return
      const habit = { id: generateId(), title: t, completed: false, completions: 0 }
      dispatch({ type: 'ADD_HABIT', payload: habit })
      setText('')
      inputRef.current?.focus()
    },
    [text, dispatch]
  )

  const del = useCallback(id => dispatch({ type: 'DELETE_HABIT', payload: id }), [dispatch])
  const toggle = useCallback(id => dispatch({ type: 'TOGGLE_COMPLETE', payload: id }), [dispatch])

  const sorted = useMemo(
    () => [...state.habits].sort((a, b) => (b.completions || 0) - (a.completions || 0)),
    [state.habits]
  )

  return (
    <section>
      <form onSubmit={add} className="add-form">
        <input
          ref={inputRef}
          placeholder="Add a daily habit"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul className="habits-list">
        {sorted.map(h => (
          <HabitItem key={h.id} habit={h} onToggle={toggle} onDelete={del} />
        ))}
      </ul>
    </section>
  )
}
