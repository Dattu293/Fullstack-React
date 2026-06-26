import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react'

const UserContext = createContext(null)

const initialState = {
  user: null,
  habits: [],
}

function habitsReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, ...action.payload }
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'ADD_HABIT':
      return { ...state, habits: [action.payload, ...state.habits] }
    case 'DELETE_HABIT':
      return { ...state, habits: state.habits.filter(h => h.id !== action.payload) }
    case 'TOGGLE_COMPLETE': {
      const today = new Date().toISOString().slice(0, 10)
      const habits = state.habits.map(h => {
        if (h.id !== action.payload) return h
        const completed = !h.completed
        let completions = h.completions || 0
        let lastCompletedDate = h.lastCompletedDate || null
        if (completed && lastCompletedDate !== today) {
          completions = completions + 1
          lastCompletedDate = today
        }
        return { ...h, completed, completions, lastCompletedDate }
      })
      return { ...state, habits }
    }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(habitsReducer, initialState)

  const loadForUser = useCallback(username => {
    if (!username) return
    const key = `habit_user_${username}`
    try {
      const raw = localStorage.getItem(key)
      if (raw) {
        const parsed = JSON.parse(raw)
        dispatch({ type: 'INIT', payload: parsed })
      } else {
        dispatch({ type: 'INIT', payload: { user: username, habits: [] } })
      }
    } catch (e) {
      dispatch({ type: 'INIT', payload: { user: username, habits: [] } })
    }
  }, [])

  useEffect(() => {
    if (!state.user) return
    const key = `habit_user_${state.user}`
    const payload = { user: state.user, habits: state.habits }
    try {
      localStorage.setItem(key, JSON.stringify(payload))
      localStorage.setItem('habit_active_user', state.user)
    } catch (e) {
      // ignore storage errors
    }
  }, [state.user, state.habits])

  useEffect(() => {
    try {
      const activeUser = localStorage.getItem('habit_active_user')
      if (activeUser) {
        loadForUser(activeUser)
      }
    } catch (e) {
      // ignore storage errors
    }
  }, [loadForUser])

  return (
    <UserContext.Provider value={{ state, dispatch, loadForUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be used within UserProvider')
  return ctx
}

export default UserContext
