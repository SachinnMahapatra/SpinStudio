import { useEffect, useRef, useState } from 'react'

export default function useWheelGame() {
  const [roster, setRoster] = useState([])
  const [mode, setMode] = useState('classic')
  const [eliminated, setEliminated] = useState([])
  const [picked, setPicked] = useState('')
  const [rotation, setRotation] = useState(0)
  const [duration, setDuration] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const remaining = roster.filter(name => !eliminated.includes(name))
  const playingRound = eliminated.length > 0
  const locked = spinning || playingRound
  const knockout = mode === 'elimination'
  const winner = knockout && playingRound && remaining.length === 1 ? remaining[0] : picked
  const canSpin = !spinning && remaining.length >= (knockout ? 2 : 1)

  function reset(nextMode = mode) {
    if (spinning) return
    setMode(nextMode)
    setEliminated([])
    setPicked('')
    setRotation(0)
    setDuration(0)
  }

  function editRoster(next) {
    if (locked) return
    setRoster(next)
    setPicked('')
  }

  function spin() {
    if (!canSpin || timer.current !== null) return
    const index = Math.floor(Math.random() * remaining.length)
    const name = remaining[index]
    const target = 360 - (index + 0.5) * 360 / remaining.length
    const ms = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 3800
    setDuration(ms)
    setRotation(previous => previous + 1800 + (target - previous % 360 + 360) % 360)
    setSpinning(true)
    setPicked('')
    timer.current = setTimeout(() => {
      if (knockout) setEliminated(previous => [...previous, name])
      else setPicked(name)
      setSpinning(false)
      timer.current = null
    }, ms)
  }

  return { roster, remaining, eliminated, mode, winner, spinning, rotation, duration,
    canSpin, locked, editRoster, reset, spin }
}
