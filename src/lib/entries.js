export const colors = ['#ff986d', '#ffd775', '#b9b0f2', '#a0d5c6', '#f4a7c0', '#a5c9ed', '#ddd99a', '#e0b5e8']

const keyFor = name => name.trim().replace(/\s+/g, ' ').toLowerCase()

export function parseEntries(draft, bulk, roster) {
  const seen = new Set(roster.map(keyFor))
  const fresh = []
  const duplicates = new Map()
  for (const part of bulk ? draft.split(/[,\r\n]+/) : [draft]) {
    const name = part.trim()
    if (!name) continue
    const key = keyFor(name)
    if (seen.has(key)) duplicates.set(key, name)
    else fresh.push(name)
    seen.add(key)
  }
  return { fresh, warning: duplicates.size ? 'Already entered: ' + [...duplicates.values()].join(', ') : '' }
}
