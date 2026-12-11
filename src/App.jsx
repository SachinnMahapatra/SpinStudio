import EntriesPanel from './components/EntriesPanel'
import Wheel from './components/Wheel'
import WinnerDialog from './components/WinnerDialog'
import useWheelGame from './hooks/useWheelGame'

export default function App() {
  const game = useWheelGame()
  const knockout = game.mode === 'elimination'
  const lastOut = game.eliminated.at(-1)
  return <>
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 text-lg font-bold tracking-tight sm:px-10">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-ink text-xl text-orange-300">✦</span> Spin Studio
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-10 lg:py-12">
      <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl">Wheel Spinner<span className="text-orange-500">.</span></h1>
      <p className="mt-3 mb-6 text-stone-600">Add your names and choose how to pick a winner.</p>
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)]">
        <section aria-label="Wheel" className="min-w-0 rounded-3xl border border-violet-100 bg-[#f0edf7] p-5 sm:p-7">
          <label htmlFor="spin-mode" className="mb-1 block text-sm font-semibold">Spin mode</label>
          <select id="spin-mode" className="field sm:max-w-64" value={game.mode} disabled={game.spinning}
            onChange={event => game.reset(event.target.value)}>
            <option value="classic">Pick a winner</option>
            <option value="elimination">Last one standing</option>
          </select>
          <p className="mt-2 text-sm text-stone-600">{knockout ? 'Start with at least two names. Each spin removes one until a winner remains.' : 'Each spin picks one winner from the full list.'}</p>
          <div className="mt-9 flex flex-col items-center gap-5">
            <Wheel names={game.remaining} rotation={game.rotation} duration={game.duration} />
            <button disabled={!game.canSpin} onClick={game.spin} className="rounded-xl bg-ink px-7 py-3 font-semibold text-white disabled:opacity-55">
              {game.spinning ? 'Spinning…' : knockout ? 'Spin to eliminate' : 'Spin the wheel'}
            </button>
            <div role="status" aria-live="polite" className="w-full space-y-1 text-center wrap-anywhere empty:hidden">
              {lastOut && <p>Eliminated · <strong>{lastOut}</strong></p>}
              {game.winner && <p className="rounded-xl bg-white px-4 py-3 text-lg">Winner · <strong>{game.winner}</strong></p>}
            </div>
            {lastOut && <button disabled={game.spinning} onClick={() => game.reset()} className="text-sm font-semibold underline underline-offset-4">Restart with all names</button>}
          </div>
        </section>
        <div className="min-w-0 max-md:row-start-1"><EntriesPanel game={game} /></div>
      </div>
    </main>
    {game.winner && <WinnerDialog name={game.winner} />}
  </>
}
