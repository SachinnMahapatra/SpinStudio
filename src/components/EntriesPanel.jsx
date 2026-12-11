import { useRef, useState } from 'react'
import { colors, parseEntries } from '../lib/entries'

export default function EntriesPanel({ game }) {
  const [tab, setTab] = useState('single')
  const [drafts, setDrafts] = useState({ single: '', list: '' })
  const [notice, setNotice] = useState('')
  const field = useRef(null)
  const bulk = tab === 'list'
  const { fresh, warning } = parseEntries(drafts[tab], bulk, game.roster)
  const fieldProps = {
    ref: field, id: 'names', className: 'field', value: drafts[tab],
    'aria-describedby': 'entry-warning',
    onChange(event) {
      setDrafts({ ...drafts, [tab]: event.target.value })
      setNotice('')
    }
  }

  function add(event) {
    event.preventDefault()
    if (game.locked || !fresh.length) return
    game.editRoster([...game.roster, ...fresh])
    setNotice(warning)
    setDrafts({ ...drafts, [tab]: '' })
    field.current.focus()
  }

  return <section className="min-w-0 rounded-3xl border border-stone-200 bg-white p-5 sm:p-7">
    <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight">Entries
      <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-sm">{game.remaining.length}</span>
    </h2>
    <fieldset disabled={game.locked} className="mt-5 min-w-0">
      <div className="mb-5 flex rounded-xl bg-stone-100 p-1">
        {[['single','One by one'], ['list','Paste a list']].map(([id,label]) =>
          <button key={id} className="tab" aria-pressed={tab === id}
            onClick={() => { setTab(id); setNotice('') }}>{label}</button>)}
      </div>
      <form onSubmit={add}>
        <label htmlFor="names" className="mb-2 block text-sm font-semibold">{bulk ? 'Names' : 'Name'}</label>
        {bulk ? <textarea {...fieldProps} rows="4" placeholder="Separate names with commas or new lines" />
          : <input {...fieldProps} placeholder="Enter a name" />}
        <p id="entry-warning" role="status" className="wrap-anywhere text-sm text-red-700">{warning || notice}</p>
        <button disabled={!fresh.length || game.locked} className="mt-3 w-full rounded-xl bg-orange-200 py-3 font-semibold disabled:bg-stone-100 disabled:text-stone-500">
          + {bulk ? 'Add names' : 'Add name'}
        </button>
      </form>
    </fieldset>
    <h3 className="mt-6 border-t border-stone-200 pt-5 text-sm font-semibold">On the wheel</h3>
    {game.remaining.length ? <ul className="mt-2 max-h-64 overflow-auto">
      {game.remaining.map((name,i) => <li key={name} className="flex items-center gap-3 py-1">
        <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: colors[i % colors.length] }} />
        <span className="min-w-0 flex-1 wrap-anywhere">{name}</span>
        {!game.locked && <button aria-label={'Remove ' + name} className="size-9 text-lg text-stone-500"
          onClick={() => { game.editRoster(game.roster.filter(entry => entry !== name)); setNotice('') }}>×</button>}
      </li>)}
    </ul> : <p className="mt-2 text-sm text-stone-500">Your added names will appear here.</p>}
  </section>
}
