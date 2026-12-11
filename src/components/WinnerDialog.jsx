import { useEffect, useRef } from 'react'
import { colors } from '../lib/entries'

export default function WinnerDialog({ name }) {
  const dialog = useRef(null)

  useEffect(() => {
    const popup = dialog.current
    popup.showModal()
    return () => popup.close()
  }, [])

  return <dialog ref={dialog} aria-labelledby="winner-title" aria-describedby="winner-name"
    className="winner-dialog fixed inset-0 m-auto max-h-[90dvh] w-[min(26rem,90vw)] overflow-y-auto rounded-3xl bg-orange-50 text-ink shadow-2xl backdrop:bg-ink/65">
    <div className="relative isolate overflow-hidden px-6 py-9 text-center sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden">
        {Array.from({ length: 26 }, (_, i) => <i key={i}
          className="winner-confetti absolute -top-4 h-3 w-1.5 rounded-sm"
          style={{
            left: (i * 37 % 100) + '%',
            backgroundColor: colors[i % colors.length],
            animationDelay: (i % 7) * 70 + 'ms',
            '--drift': ((i % 5) - 2) * 18 + 'px'
          }} />)}
      </div>
      <span aria-hidden="true" className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-amber-200 text-3xl">🏆</span>
      <h2 id="winner-title" className="text-xl font-semibold">Congratulations!</h2>
      <p id="winner-name" className="winner-name my-3 text-4xl leading-tight font-bold tracking-tight wrap-anywhere sm:text-5xl">{name}</p>
      <form method="dialog" className="mt-6">
        <button autoFocus className="rounded-xl bg-ink px-7 py-3 font-semibold text-white">Back to wheel</button>
      </form>
    </div>
  </dialog>
}
