import { useRef, useEffect } from 'react'
import { colors } from '../lib/entries'

export default function Wheel({ names, rotation, duration }) {
  const canvas = useRef(null)
  useEffect(() => {
    const ctx = canvas.current.getContext('2d')
    const count = names.length || 8
    const arc = 2 * Math.PI / count
    ctx.setTransform(1, 0, 0, 1, 450, 450)
    ctx.clearRect(-450, -450, 900, 900)
    for (let i = 0; i < count; i++) {
      const start = -Math.PI / 2 + i * arc
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, 450, start, start + arc)
      ctx.closePath()
      ctx.fillStyle = colors[i % colors.length]
      ctx.fill()
      if (count > 1) {
        ctx.strokeStyle = '#ffffffa0'
        ctx.lineWidth = 2
        ctx.stroke()
      }
      if (!names[i]) continue
      ctx.save()
      const angle = start + arc / 2
      ctx.rotate(angle)
      ctx.translate(280, 0)
      if (Math.cos(angle) < 0) ctx.rotate(Math.PI)
      ctx.fillStyle = '#302c36'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = 'bold ' + Math.min(38, 1200 / count) + 'px system-ui'
      ctx.fillText(names[i], 0, 0, 250)
      ctx.restore()
    }
  }, [names])
  return <div className="relative aspect-square w-[88%] max-w-96 rounded-full border-[7px] border-ink bg-ink shadow-xl">
    <canvas ref={canvas} width="900" height="900" role="img" aria-label={'Wheel with ' + names.length + ' names'}
      className="size-full rounded-full transition-transform ease-[cubic-bezier(.12,.67,.14,1)]"
      style={{ transform: 'rotate(' + rotation + 'deg)', transitionDuration: duration + 'ms' }} />
    <span aria-hidden="true" className="absolute -top-4 left-1/2 h-9 w-8 -translate-x-1/2 bg-ink [clip-path:polygon(0_0,100%_0,50%_100%)]" />
    <span aria-hidden="true" className="absolute top-1/2 left-1/2 grid aspect-square w-[18%] -translate-1/2 place-items-center rounded-full border-4 border-orange-50 bg-ink text-2xl text-orange-50">✦</span>
  </div>
}
