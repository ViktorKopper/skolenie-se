// Odhad sily hesla – beží len v prehliadači, nič sa neodosiela.
// Zjednodušený model útočníka: 10 miliárd pokusov za sekundu, pozná bežné heslá, slová,
// roky, klávesnicové rady a zámeny znakov (P@ssw0rd). Je to výučbový odhad, nie audit.

const GUESSES_PER_SECOND = 1e10

// bežné heslá a slová, ktoré útočníci skúšajú ako prvé (porovnáva sa po odstránení diakritiky a zámen)
const COMMON = [
  'password', 'passw', 'heslo', 'admin', 'qwerty', 'qwertz', 'asdf', 'letmein', 'welcome', 'iloveyou', 'monkey', 'dragon',
  'leto', 'zima', 'jar', 'jesen', 'januar', 'februar', 'marec', 'april', 'maj', 'jun', 'jul', 'august', 'september', 'oktober', 'november', 'december',
  'slovensko', 'slovakia', 'bratislava', 'kosice', 'zilina', 'nitra', 'presov', 'banska', 'trnava', 'trencin',
  'uppvl', 'vicepremier', 'urad', 'vlada', 'praca', 'skola', 'firma', 'office', 'microsoft', 'windows',
  'jakub', 'peter', 'martin', 'tomas', 'michal', 'lukas', 'jan', 'jana', 'maria', 'eva', 'anna', 'zuzana', 'katarina', 'lucia', 'veronika', 'marek', 'filip', 'adam', 'samuel',
  'laska', 'slnko', 'mama', 'tato', 'pes', 'macka', 'futbal', 'hokej', 'slovan', 'heslo', 'tajne', 'secret', 'love', 'summer', 'winter', 'spring',
  'abc', 'abcd', 'test', 'user', 'login',
]
const SEQUENCES = ['0123456789', '9876543210', 'abcdefghijklmnopqrstuvwxyz', 'qwertzuiop', 'qwertyuiop', 'asdfghjkl', 'yxcvbnm', 'zxcvbnm']
const LEET: Record<string, string> = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '@': 'a', '$': 's', '5': 's', '7': 't', '!': 'i' }

const strip = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')

export type PasswordEstimate = { bits: number; level: 0 | 1 | 2 | 3 | 4; label: string; time: string; notes: string[] }

const LABELS = ['Veľmi slabé', 'Slabé', 'Priemerné', 'Silné', 'Veľmi silné'] as const

function poolSize(pw: string) {
  let pool = 0
  if (/[a-z]/.test(pw)) pool += 26
  if (/[A-Z]/.test(pw)) pool += 26
  if (/[0-9]/.test(pw)) pool += 10
  if (/[^a-zA-Z0-9\s]/.test(strip(pw))) pool += 33
  if (/\s/.test(pw)) pool += 1
  if (/[^\x00-\x7f]/.test(pw)) pool += 20 // diakritika
  return Math.max(pool, 10)
}

export function estimatePassword(pw: string): PasswordEstimate | null {
  if (!pw) return null
  const notes: string[] = []
  const pool = poolSize(pw)
  const perChar = Math.log2(pool)

  // normalizovaná podoba na hľadanie slov: bez diakritiky, malé písmená, zámeny znakov späť
  const base = strip(pw).toLowerCase()
  const norm = base.replace(/[0134@$57!]/g, (c) => LEET[c] || c)
  const covered = new Array(pw.length).fill(false)
  let bits = 0
  let words = 0
  let leet = false

  // 1) bežné slová/heslá → jedno slovo ≈ 14 bitov (+ variácie)
  const sorted = [...new Set(COMMON)].sort((a, b) => b.length - a.length)
  for (const w of sorted) {
    let from = 0
    while (true) {
      const at = norm.indexOf(w, from)
      if (at < 0) break
      if (!covered.slice(at, at + w.length).some(Boolean)) {
        for (let k = at; k < at + w.length; k++) covered[k] = true
        if (base.slice(at, at + w.length) !== w) leet = true
        bits += 14
        words++
      }
      from = at + 1
    }
  }
  if (words) notes.push('Obsahuje bežné slovo alebo meno, ktoré útočník skúša medzi prvými.')
  if (leet) notes.push('Zámeny ako @ za a alebo 0 za o útočníka nezdržia – pozná ich.')

  // 2) roky 1950–2039 → ~7 bitov
  const years = [...base.matchAll(/(19[5-9]\d|20[0-3]\d)/g)]
  for (const m of years) {
    const at = m.index!
    if (!covered.slice(at, at + 4).some(Boolean)) {
      for (let k = at; k < at + 4; k++) covered[k] = true
      bits += 7
    }
  }
  if (years.length) notes.push('Rok (narodenia, aktuálny…) je ľahko uhádnuteľný.')

  // 3) postupnosti (123, abc, qwerty) a opakovania (aaaa)
  let seqFound = false
  for (let i = 0; i < base.length - 2; i++) {
    if (covered[i]) continue
    const tri = base.slice(i, i + 3)
    if (SEQUENCES.some((s) => s.includes(tri)) || (tri[0] === tri[1] && tri[1] === tri[2])) {
      let j = i + 3
      while (j < base.length && !covered[j] && (SEQUENCES.some((s) => s.includes(base.slice(i, j + 1))) || base[j] === base[i])) j++
      for (let k = i; k < j; k++) covered[k] = true
      bits += 4
      seqFound = true
      i = j - 1
    }
  }
  if (seqFound) notes.push('Obsahuje postupnosť alebo opakovanie (123, abc, qwerty, aaa).')

  // 4) zvyšné znaky ako náhodné
  const rest = covered.filter((c) => !c).length
  bits += rest * perChar
  // veľké písmeno na začiatku a znak/číslo na konci sú očakávaný vzor
  if (/^[A-ZÁ-Ž]/.test(pw) && /[0-9!?.]$/.test(pw) && pw.length < 14) {
    bits = Math.max(0, bits - 4)
    notes.push('Vzor „Veľké písmeno na začiatku, číslo alebo ! na konci“ je veľmi bežný.')
  }

  // 5) heslová fráza: útočník môže skúšať celé slová → každé slovo ≈ 17 bitov (slovník so skloňovaním)
  const parts = pw.split(/[\s\-_.,+]+/).filter(Boolean)
  const wordParts = parts.filter((p) => /^\p{L}{3,}$/u.test(p))
  if (wordParts.length >= 3) {
    const other = parts.filter((p) => !wordParts.includes(p)).join('').length
    bits = Math.min(bits, wordParts.length * 17 + other * perChar + 3)
    if (wordParts.length >= 4 && !words) notes.push('Výborne – fráza zo 4 a viac slov je dlhá a ľahko zapamätateľná.')
    else if (wordParts.length === 3) notes.push('Pridajte ešte jedno slovo – každé ďalšie slovo silu výrazne zvýši.')
  }

  if (pw.length < 12) notes.push('Heslo je kratšie ako 12 znakov – dĺžka pomáha najviac.')

  bits = Math.round(bits)
  let level: PasswordEstimate['level'] = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4
  if (pw.length < 12 && level > 2) level = 2
  return { bits, level, label: LABELS[level], time: crackTime(bits), notes }
}

function crackTime(bits: number) {
  const seconds = Math.pow(2, bits) / 2 / GUESSES_PER_SECOND
  if (seconds < 1) return 'okamžite'
  const units: [number, string, string, string][] = [
    [60, 'sekunda', 'sekundy', 'sekúnd'],
    [3600, 'minúta', 'minúty', 'minút'],
    [86400, 'hodina', 'hodiny', 'hodín'],
    [86400 * 365, 'deň', 'dni', 'dní'],
  ]
  let div = 1
  for (const [lim, one, few, many] of units) {
    if (seconds < lim) {
      const n = Math.floor(seconds / div)
      return `${n} ${n === 1 ? one : n < 5 ? few : many}`
    }
    div = lim
  }
  const years = seconds / (86400 * 365)
  if (years < 1000) {
    const n = Math.floor(years)
    return `${n} ${n === 1 ? 'rok' : n < 5 ? 'roky' : 'rokov'}`
  }
  if (years < 1e6) return 'tisíce rokov'
  if (years < 1e9) return 'milióny rokov'
  return 'prakticky nikdy'
}

export const PASSWORD_EXAMPLES = ['heslo123', 'Leto2026!', 'P@ssw0rd1!', 'Jakub2014!', 'kT9#qL2v', 'sova-kľúč-polievka-tramvaj']
