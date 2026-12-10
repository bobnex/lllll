// Client-side friction only. The callable Cloud Function also enforces server-side limits.
export function localRateLimit(key:string, limit=4, windowMs=60_000) {
  const now=Date.now()
  const storageKey=`vespera:${key}`
  const old=JSON.parse(sessionStorage.getItem(storageKey)||'[]') as number[]
  const fresh=old.filter(t=>now-t<windowMs)
  if(fresh.length>=limit) throw new Error('Please wait a moment before trying again.')
  fresh.push(now); sessionStorage.setItem(storageKey,JSON.stringify(fresh))
}
