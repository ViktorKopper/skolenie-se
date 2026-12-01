'use client'

import Link from 'next/link'
import React, { useCallback, useMemo, useState } from 'react'
import type { CardItem, ChoiceItem, DeskScene, DialogNode, EmailScene, Exercise, MfaItem, PostScene, Scene, SmsScene, Spot, UrlItem } from '@/exercises/data'
import { exerciseMax } from '@/exercises/data'
import { estimatePassword, PASSWORD_EXAMPLES } from '@/exercises/password'

type Finish = (score: number) => void

// ───────────────────────────── obal: výsledok + uloženie
export default function ExercisePlayer({ exercise, best }: { exercise: Exercise; best: number | null }) {
  const [run, setRun] = useState(0)
  const [result, setResult] = useState<{ score: number; saved: 'saving' | 'ok' | 'err' } | null>(null)
  const max = exerciseMax(exercise)

  const finish = useCallback<Finish>(
    async (score) => {
      setResult({ score, saved: 'saving' })
      try {
        const res = await fetch('/progress/cvicenie', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug: exercise.slug, score }),
        })
        setResult({ score, saved: res.ok ? 'ok' : 'err' })
      } catch {
        setResult({ score, saved: 'err' })
      }
    },
    [exercise.slug],
  )

  const restart = () => {
    setResult(null)
    setRun((r) => r + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (result) {
    const perfect = result.score === max
    const scored = exercise.type !== 'password' && exercise.type !== 'dialog'
    return (
      <div className="ex-result" role="status">
        <div className={`ex-result__badge${perfect ? ' ex-result__badge--ok' : ''}`}>
          {scored ? (
            <>
              <strong>{result.score}</strong>
              <span>z {max}</span>
            </>
          ) : (
            <Check />
          )}
        </div>
        <div>
          <h2 className="govuk-heading-m">
            {exercise.type === 'dialog'
              ? result.score
                ? 'Útok ste zastavili'
                : 'Tentoraz útočník uspel'
              : exercise.type === 'password'
                ? 'Cvičenie dokončené'
                : perfect
                  ? 'Výborne, všetko správne'
                  : 'Cvičenie dokončené'}
          </h2>
          <p className="govuk-body">
            {exercise.type === 'dialog' && !result.score
              ? 'Skúste rozhovor ešte raz a vyberte inú cestu.'
              : scored && !perfect
                ? 'Prejdite si vysvetlenia a skúste to znova – cvičenie môžete opakovať koľkokrát chcete.'
                : 'Cvičenie môžete kedykoľvek zopakovať.'}
            {best != null && scored && ` Váš doterajší najlepší výsledok: ${Math.max(best, result.score)} z ${max}.`}
          </p>
          <p className="govuk-body-s ex-result__saved">
            {result.saved === 'saving' && 'Ukladám…'}
            {result.saved === 'ok' && 'Uložené do Môjho školenia.'}
            {result.saved === 'err' && 'Výsledok sa nepodarilo uložiť. Skúste to neskôr.'}
          </p>
          <div className="govuk-button-group">
            <button type="button" className="govuk-button" onClick={restart}>
              Skúsiť znova
            </button>
            <Link className="govuk-button govuk-button--secondary" href="/cvicenia">
              Ďalšie cvičenia
            </Link>
          </div>
        </div>
      </div>
    )
  }

  switch (exercise.type) {
    case 'hotspot':
      return <Hotspot key={run} scenes={exercise.scenes} onFinish={finish} />
    case 'cards':
      return <Cards key={run} items={exercise.items} onFinish={finish} />
    case 'url':
      return <UrlCheck key={run} items={exercise.items} onFinish={finish} />
    case 'dialog':
      return <Dialog key={run} intro={exercise.intro} nodes={exercise.nodes} onFinish={finish} />
    case 'mfa':
      return <Mfa key={run} items={exercise.items} onFinish={finish} />
    case 'password':
      return <Password key={run} onFinish={finish} />
    case 'choice':
      return <Choice key={run} question={exercise.question} items={exercise.items} onFinish={finish} />
  }
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

function Progress({ i, n, label }: { i: number; n: number; label: string }) {
  return (
    <div className="ex-progress">
      <span>
        {label} {i + 1} z {n}
      </span>
      <span className="ex-progress__bar">
        <span style={{ width: `${Math.round(((i + 1) / n) * 100)}%` }} />
      </span>
    </div>
  )
}

function Feedback({ ok, title, children }: { ok: boolean; title: string; children: React.ReactNode }) {
  return (
    <div className={`ex-feedback ${ok ? 'ex-feedback--ok' : 'ex-feedback--bad'}`} role="status">
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  )
}

// ───────────────────────────── 1. hľadanie znakov (e-mail, SMS, stôl)
function Hotspot({ scenes, onFinish }: { scenes: Scene[]; onFinish: Finish }) {
  const [idx, setIdx] = useState(0)
  const [found, setFound] = useState<string[]>([])
  const [revealed, setRevealed] = useState(false)
  const [msg, setMsg] = useState<{ hit: boolean; spot?: Spot } | null>(null)
  const [total, setTotal] = useState(0)
  const scene = scenes[idx]
  const spots = scene.spots as Record<string, Spot>
  const keys = Object.keys(spots)
  const allFound = found.length === keys.length
  const last = idx === scenes.length - 1

  const click = (key: string) => {
    if (revealed) return
    const s = spots[key]
    if (!s) return setMsg({ hit: false })
    if (!found.includes(key)) setFound((f) => [...f, key])
    setMsg({ hit: true, spot: s })
  }
  const next = () => {
    const sum = total + found.length // po „Ukázať zvyšné“ sa už nedá klikať
    if (last) return onFinish(sum)
    setTotal(sum)
    setIdx(idx + 1)
    setFound([])
    setRevealed(false)
    setMsg(null)
  }

  const state = (key: string): HotState => {
    if (!spots[key]) return 'plain'
    if (found.includes(key)) return { n: keys.indexOf(key) + 1, kind: 'found' }
    if (revealed) return { n: keys.indexOf(key) + 1, kind: 'missed' }
    return 'plain'
  }
  const H = ({ k, children, block }: { k: string; children: React.ReactNode; block?: boolean }) => (
    <Hot state={state(k)} onClick={() => click(k)} block={block}>
      {children}
    </Hot>
  )

  return (
    <div>
      {scenes.length > 1 && <Progress i={idx} n={scenes.length} label="Správa" />}
      <h2 className="govuk-heading-m">{scene.title}</h2>
      <p className="govuk-body">
        {('prompt' in scene && scene.prompt) || 'Klikajte na miesta, ktoré sú podozrivé.'} Nájdite <strong>{keys.length}</strong> {keys.length < 5 ? 'varovné znaky' : 'varovných znakov'}.
      </p>
      <div className="ex-hot">
        <div className="ex-hot__stage">
          {scene.kind === 'email' && <EmailView s={scene} H={H} />}
          {scene.kind === 'sms' && <SmsView s={scene} H={H} />}
          {scene.kind === 'desk' && <DeskView s={scene} state={state} click={click} />}
          {scene.kind === 'post' && <PostView s={scene} state={state} click={click} />}
        </div>
        <aside className="ex-hot__side">
          <div className="ex-hot__count">
            Nájdené: <strong>{found.length} z {keys.length}</strong>
          </div>
          {msg &&
            (msg.hit && msg.spot ? (
              <Feedback ok title={msg.spot.title}>
                {msg.spot.explain}
              </Feedback>
            ) : (
              <Feedback ok={false} title="Toto je v poriadku">
                Na tomto mieste nič podozrivé nie je. Hľadajte ďalej.
              </Feedback>
            ))}
          {(allFound || revealed) && (
            <ol className="ex-hot__list">
              {keys.map((k, i) => (
                <li key={k} className={found.includes(k) ? 'is-found' : 'is-missed'}>
                  <span className="ex-num">{i + 1}</span>
                  <div>
                    <strong>{spots[k].title}</strong>
                    <span>{spots[k].explain}</span>
                  </div>
                </li>
              ))}
            </ol>
          )}
          <div className="govuk-button-group">
            {allFound || revealed ? (
              <button type="button" className="govuk-button" onClick={next}>
                {last ? 'Dokončiť' : 'Ďalšia správa'}
              </button>
            ) : (
              <button type="button" className="govuk-button govuk-button--secondary" onClick={() => (setRevealed(true), setMsg(null))}>
                Ukázať zvyšné
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

type HotState = 'plain' | { n: number; kind: 'found' | 'missed' }
type HProps = { k: string; children: React.ReactNode; block?: boolean; key?: React.Key }

function Hot({ state, onClick, children, block }: { state: HotState; onClick: () => void; children: React.ReactNode; block?: boolean }) {
  const cls = state === 'plain' ? '' : ` is-${state.kind}`
  const Tag = block ? 'div' : 'span'
  return (
    <Tag
      role="button"
      tabIndex={0}
      className={`ex-spot${block ? ' ex-spot--block' : ''}${cls}`}
      onClick={onClick}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
    >
      {children}
      {state !== 'plain' && <span className="ex-num ex-spot__num">{state.n}</span>}
    </Tag>
  )
}

function EmailView({ s, H }: { s: EmailScene; H: (p: HProps) => React.ReactElement }) {
  return (
    <div className="ex-mail">
      <div className="ex-mail__bar">
        <span />
        <span />
        <span />
        <em>{s.to ? 'Nová správa – koncept' : 'Doručená pošta'}</em>
      </div>
      <div className="ex-mail__head">
        <div className="ex-mail__subject">
          <H k="subject">{s.subject}</H>
        </div>
        <div className="ex-mail__from">
          <span className="ex-mail__avatar" aria-hidden="true">
            {s.fromName.charAt(0)}
          </span>
          <div>
            <H k="from">
              <strong>{s.fromName}</strong> &lt;{s.fromAddr}&gt;
            </H>
            {s.to ? (
              <div className="ex-mail__to">
                Komu:{' '}
                <H k="to">{s.to}</H>
                <span className="ex-mail__meta"> · {s.date}</span>
              </div>
            ) : (
              <div className="ex-mail__meta">Komu: mne · {s.date}</div>
            )}
          </div>
        </div>
      </div>
      <div className="ex-mail__body">
        <p>
          <H k="greeting">{s.greeting}</H>
        </p>
        {s.body.map((b, i) => (
          <p key={i}>
            <H k={`body${i}`}>{b}</H>
          </p>
        ))}
        {s.urgency && (
          <p className="ex-mail__urgent">
            <H k="urgency">{s.urgency}</H>
          </p>
        )}
        {s.button && (
          <H k="link" block>
            <span className="ex-mail__btn">{s.button}</span>
            <span className="ex-mail__hover">
              Po prejdení myšou: <code>{s.link}</code>
            </span>
          </H>
        )}
        {s.attachment && (
          <H k="attachment" block>
            <span className="ex-mail__att">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" />
              </svg>
              {s.attachment}
            </span>
          </H>
        )}
        <p>
          <H k="signature">{s.signature}</H>
        </p>
        {s.quoted && (
          <H k="quoted" block>
            <span className="ex-mail__quote">
              <small>———— Pôvodná správa ————</small>
              <small>{s.quoted.header}</small>
              <span>{s.quoted.text}</span>
            </span>
          </H>
        )}
        {s.attachments && (
          <div className="ex-mail__atts">
            {s.attachments.map((a, i) => (
              <H key={a.name} k={`att${i}`} block>
                <span className="ex-mail__attcard">
                  <span className={`ex-mail__fileicon ex-mail__fileicon--${a.kind}`}>{a.kind.toUpperCase()}</span>
                  <span>
                    <strong>{a.name}</strong>
                    <small>{a.preview}</small>
                  </span>
                </span>
              </H>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function SmsView({ s, H }: { s: SmsScene; H: (p: HProps) => React.ReactElement }) {
  return (
    <div className="ex-phone">
      <div className="ex-phone__top">
        <H k="sender">{s.sender}</H>
        <small>SMS</small>
      </div>
      <div className="ex-phone__chat">
        <div className="ex-phone__time">
          <H k="time">Dnes {s.time}</H>
        </div>
        <div className="ex-phone__bubble">
          <H k="text">{s.text}</H>{' '}
          <H k="link">
            <span className="ex-phone__link">{s.link}</span>
          </H>
        </div>
      </div>
    </div>
  )
}

type Area = [string, number, number, number, number]

// Kliknuteľná oblasť v SVG scéne: rámik a číslo (vľavo hore) po nájdení
function hitArea(spots: Record<string, Spot | undefined>, state: (k: string) => HotState, click: (k: string) => void, label: (k: string) => string) {
  return function A([k, x, y, w, h]: Area) {
    const st = spots[k] ? state(k) : 'plain'
    return (
      <g
        key={k}
        role="button"
        tabIndex={0}
        aria-label={label(k)}
        className="ex-desk__hit"
        onClick={() => click(k)}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), click(k))}
      >
        <rect x={x} y={y} width={w} height={h} rx="10" className={st === 'plain' ? 'ex-desk__area' : `ex-desk__area is-${st.kind}`} />
        {st !== 'plain' && (
          <g className={`ex-desk__num is-${st.kind}`}>
            <circle cx={x + 4} cy={y + 4} r="14" />
            <text x={x + 4} y={y + 9} textAnchor="middle">
              {st.n}
            </text>
          </g>
        )}
      </g>
    )
  }
}

const POST_LABELS: Record<string, string> = {
  text: 'Text príspevku',
  board: 'Tabuľa na stene',
  monitor: 'Monitor',
  badge: 'Vstupná karta',
  face: 'Tvár',
  plant: 'Rastlina',
  mug: 'Hrnček',
}

function PostView({ s, state, click }: { s: PostScene; state: (k: string) => HotState; click: (k: string) => void }) {
  const A = hitArea(s.spots as Record<string, Spot>, state, click, (k) => POST_LABELS[k] || k)
  const areas: Area[] = [
    ['text', 26, 76, 728, 58],
    ['board', 52, 162, 228, 160],
    ['monitor', 488, 166, 220, 150],
    ['badge', 342, 388, 96, 74],
  ]
  const decoys: Area[] = [
    ['face', 352, 270, 76, 84],
    ['plant', 712, 300, 60, 120],
    ['mug', 600, 384, 60, 60],
  ]
  const words = s.text.split(' ')
  const lines: string[] = ['']
  for (const w of words) {
    if ((lines[lines.length - 1] + ' ' + w).length > 72) lines.push(w)
    else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
  }
  return (
    <svg className="ex-desk" viewBox="0 0 780 480" role="img" aria-label="Príspevok na sociálnej sieti s fotkou z kancelárie">
      <rect width="780" height="480" fill="#fff" />
      <circle cx="44" cy="36" r="18" fill="#c7d2e3" />
      <text x="72" y="32" fontSize="15" fontWeight="700" fill="#0b0c0c" fontFamily="sans-serif">{s.author}</text>
      <text x="72" y="51" fontSize="12" fill="#6b7280" fontFamily="sans-serif">pred 5 min · verejné</text>
      {lines.map((l, i) => (
        <text key={i} x="34" y={100 + i * 22} fontSize="16" fill="#0b0c0c" fontFamily="sans-serif">
          {l}
        </text>
      ))}
      {/* fotka */}
      <rect x="26" y="146" width="728" height="320" rx="6" fill="#dfe5ee" />
      <rect x="26" y="400" width="728" height="66" fill="#c9a57a" />
      {/* tabuľa */}
      <rect x="60" y="170" width="212" height="144" rx="4" fill="#fff" stroke="#9aa3ae" strokeWidth="2" />
      {s.board.map((l, i) => (
        <text key={i} x="74" y={196 + i * 24} fontSize={i === 0 ? 14 : 13} fontWeight={i === 0 || i > 2 ? 700 : 400} fill={i === 0 ? '#1d4290' : '#0b0c0c'} fontFamily="sans-serif">
          {l}
        </text>
      ))}
      {/* monitor */}
      <rect x="496" y="174" width="204" height="130" rx="6" fill="#2b2f36" />
      <rect x="506" y="184" width="184" height="110" rx="2" fill="#fff" />
      <rect x="506" y="184" width="184" height="16" fill="#1d4290" />
      {s.inbox.map((l, i) => (
        <text key={i} x="514" y={218 + i * 20} fontSize="11" fill="#0b0c0c" fontFamily="sans-serif">
          {l}
        </text>
      ))}
      <rect x="586" y="304" width="24" height="24" fill="#6b7280" />
      <rect x="560" y="326" width="76" height="8" rx="4" fill="#6b7280" />
      {/* rastlina a hrnček */}
      <rect x="722" y="372" width="40" height="40" rx="5" fill="#8a5a3c" />
      <path d="M742 372c-18-16-22-40-10-58 4 18 10 32 10 58zM742 372c16-20 26-36 16-60-8 18-14 36-16 60z" fill="#3d8b4f" />
      <rect x="610" y="392" width="38" height="44" rx="5" fill="#fff" stroke="#1d4290" strokeWidth="3" />
      <path d="M648 402h7a7 7 0 0 1 0 18h-7" fill="none" stroke="#1d4290" strokeWidth="3" />
      {/* človek s kartou */}
      <circle cx="390" cy="310" r="32" fill="#f2c9a5" />
      <path d="M358 304 Q390 256 422 304" fill="#4b3a2f" />
      <path d="M326 466 Q328 362 390 358 Q452 362 454 466 Z" fill="#5b7fbf" />
      <path d="M372 360 L386 400 M408 360 L394 400" stroke="#1d4290" strokeWidth="3" />
      <rect x="356" y="398" width="68" height="52" rx="4" fill="#fff" stroke="#1d4290" strokeWidth="2" />
      <rect x="363" y="406" width="18" height="24" rx="2" fill="#c7d2e3" />
      <text x="386" y="418" fontSize="9" fontWeight="700" fill="#1d4290" fontFamily="sans-serif">{s.badge}</text>
      <text x="386" y="432" fontSize="8" fontWeight="700" fill="#1d4290" fontFamily="sans-serif">ÚRAD</text>
      {decoys.map(A)}
      {areas.filter(([k]) => s.spots[k as keyof PostScene['spots']]).map(A)}
    </svg>
  )
}

function DeskView({ s, state, click }: { s: DeskScene; state: (k: string) => HotState; click: (k: string) => void }) {
  // Kliknuteľné oblasti stola: [kľúč, x, y, w, h] – rámik a číslo po nájdení
  const areas: Area[] = [
    ['screen', 232, 58, 300, 182],
    ['postit', 470, 46, 76, 70],
    ['usb', 560, 318, 74, 36],
    ['papers', 40, 268, 170, 120],
    ['badge', 640, 262, 100, 116],
  ]
  const decoys: Area[] = [
    ['mug', 120, 196, 66, 70],
    ['plant', 640, 120, 90, 136],
    ['keyboard', 270, 300, 230, 54],
  ]
  const A = hitArea(s.spots as Record<string, Spot>, state, click, (k) => k)
  return (
    <svg className="ex-desk" viewBox="0 0 780 440" role="img" aria-label="Pracovný stôl kolegu">
      {/* stena a stôl */}
      <rect width="780" height="440" fill="#eef1f5" />
      <rect y="260" width="780" height="180" fill="#c9a57a" />
      <rect y="260" width="780" height="10" fill="#b48c5e" />
      {/* rastlina */}
      <rect x="660" y="208" width="50" height="46" rx="6" fill="#8a5a3c" />
      <path d="M685 210c-24-20-30-50-14-72 6 22 14 40 14 72zM685 210c22-24 34-46 22-74-10 22-18 44-22 74zM685 210c-4-30 0-58 0-76 8 22 6 52 0 76z" fill="#3d8b4f" />
      {/* hrnček */}
      <rect x="128" y="210" width="44" height="50" rx="6" fill="#fff" stroke="#1d4290" strokeWidth="3" />
      <path d="M172 222h8a8 8 0 0 1 0 22h-8" fill="none" stroke="#1d4290" strokeWidth="3" />
      {/* monitor */}
      <rect x="240" y="66" width="284" height="166" rx="8" fill="#1f2937" />
      <rect x="252" y="78" width="260" height="140" rx="3" fill="#fff" />
      <rect x="252" y="78" width="260" height="20" fill="#1d4290" />
      <text x="262" y="92" fontSize="11" fill="#fff" fontFamily="sans-serif">Outlook – Doručená pošta</text>
      <rect x="262" y="108" width="70" height="100" fill="#eef1f5" />
      {[112, 128, 144, 160, 176].map((y) => (
        <rect key={y} x="340" y={y} width={150 - (y % 3) * 20} height="8" rx="2" fill="#cbd2dc" />
      ))}
      <text x="340" y="204" fontSize="10" fill="#6b7280" fontFamily="sans-serif">prihlásený: j.novak</text>
      <rect x="366" y="232" width="32" height="30" fill="#374151" />
      <rect x="330" y="258" width="104" height="10" rx="4" fill="#374151" />
      {/* lístok s heslom */}
      <g transform="rotate(6 508 80)">
        <rect x="478" y="52" width="62" height="58" fill="#fde68a" />
        <text x="484" y="72" fontSize="10" fill="#374151" fontFamily="sans-serif">heslo:</text>
        <text x="484" y="88" fontSize="11" fill="#374151" fontFamily="sans-serif" fontWeight="700">Leto2026!</text>
      </g>
      {/* klávesnica a myš */}
      <rect x="276" y="306" width="218" height="42" rx="6" fill="#e5e7eb" stroke="#9ca3af" />
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 12 }).map((__, c) => <rect key={`${r}-${c}`} x={284 + c * 17} y={312 + r * 11} width="13" height="8" rx="1.5" fill="#fff" />),
      )}
      <rect x="520" y="312" width="26" height="38" rx="13" fill="#e5e7eb" stroke="#9ca3af" />
      {/* USB kľúč */}
      <rect x="570" y="326" width="40" height="20" rx="4" fill="#dc2626" />
      <rect x="610" y="330" width="16" height="12" fill="#9ca3af" />
      <text x="574" y="340" fontSize="8" fill="#fff" fontFamily="sans-serif" fontWeight="700">USB</text>
      {/* dokumenty */}
      <rect x="54" y="286" width="138" height="92" fill="#fff" stroke="#9ca3af" transform="rotate(-4 120 330)" />
      <rect x="50" y="280" width="138" height="92" fill="#fff" stroke="#9ca3af" />
      <text x="62" y="300" fontSize="11" fill="#b91c1c" fontFamily="sans-serif" fontWeight="700">DÔVERNÉ</text>
      <text x="62" y="316" fontSize="10" fill="#374151" fontFamily="sans-serif">Mzdy – november</text>
      {[326, 338, 350, 362].map((y) => (
        <rect key={y} x="62" y={y} width="110" height="5" rx="2" fill="#d1d5db" />
      ))}
      {/* vstupná karta */}
      <path d="M690 266c-30 10-36 30-30 44" fill="none" stroke="#1d4290" strokeWidth="4" />
      <rect x="654" y="304" width="74" height="62" rx="6" fill="#fff" stroke="#1d4290" strokeWidth="2" />
      <rect x="662" y="314" width="22" height="26" rx="2" fill="#cbd2dc" />
      <rect x="690" y="318" width="30" height="5" rx="2" fill="#1d4290" />
      <rect x="690" y="328" width="24" height="5" rx="2" fill="#9ca3af" />
      <text x="662" y="356" fontSize="9" fill="#1d4290" fontFamily="sans-serif" fontWeight="700">VSTUP</text>
      {/* klikacie oblasti */}
      {decoys.map(A)}
      {areas.filter(([k]) => s.spots[k as keyof DeskScene['spots']]).map(A)}
    </svg>
  )
}

// ───────────────────────────── 2. karty podvod / v poriadku
function Cards({ items, onFinish }: { items: CardItem[]; onFinish: Finish }) {
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const it = items[i]
  const correct = answer !== null && answer === it.fraud

  const pick = (fraud: boolean) => {
    if (answer !== null) return
    setAnswer(fraud)
    if (fraud === it.fraud) setScore((s) => s + 1)
  }
  const next = () => {
    if (i === items.length - 1) return onFinish(score)
    setI(i + 1)
    setAnswer(null)
  }

  return (
    <div className="ex-narrow">
      <Progress i={i} n={items.length} label="Správa" />
      <div className="ex-card">
        <div className="ex-card__head">
          <span className="ex-pill">{it.channel}</span>
          <span className="ex-card__from">{it.from}</span>
        </div>
        <p className="ex-card__text">{it.text}</p>
      </div>
      {answer === null ? (
        <div className="ex-choice">
          <button type="button" className="ex-choice__btn ex-choice__btn--bad" onClick={() => pick(true)}>
            Podvod
          </button>
          <button type="button" className="ex-choice__btn ex-choice__btn--ok" onClick={() => pick(false)}>
            V poriadku
          </button>
        </div>
      ) : (
        <>
          <Feedback ok={correct} title={`${correct ? 'Správne' : 'Nesprávne'} – ${it.fraud ? 'je to podvod' : 'správa je v poriadku'}`}>
            {it.explain}
          </Feedback>
          <button type="button" className="govuk-button" onClick={next}>
            {i === items.length - 1 ? 'Zobraziť výsledok' : 'Ďalšia správa'}
          </button>
        </>
      )}
    </div>
  )
}

// ───────────────────────────── výber z možností pri dokumente
function Choice({ question, items, onFinish }: { question: string; items: ChoiceItem[]; onFinish: Finish }) {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const it = items[i]
  const answered = pick !== null

  const choose = (k: number) => {
    if (answered) return
    setPick(k)
    if (k === it.correct) setScore((x) => x + 1)
  }
  const next = () => {
    if (i === items.length - 1) return onFinish(score)
    setI(i + 1)
    setPick(null)
  }

  return (
    <div className="ex-narrow">
      <Progress i={i} n={items.length} label="Položka" />
      <div className="ex-card">
        <div className="ex-card__head">
          <span className="ex-pill">{it.label}</span>
        </div>
        <p className="ex-card__text">
          <strong>{it.title}</strong>
        </p>
        {it.detail && <p className="ex-card__detail">{it.detail}</p>}
      </div>
      <h2 className="govuk-heading-s ex-q">{it.question || question}</h2>
      <div className={`ex-options${it.options.length <= 4 ? ' ex-options--row' : ''}`}>
        {it.options.map((o, k) => {
          const cls = !answered ? '' : k === it.correct ? ' is-correct' : k === pick ? ' is-wrong' : ' is-dim'
          return (
            <button key={k} type="button" className={`ex-option${cls}`} onClick={() => choose(k)} disabled={answered}>
              {o}
            </button>
          )
        })}
      </div>
      {answered && (
        <>
          <Feedback ok={pick === it.correct} title={pick === it.correct ? 'Správne' : `Nesprávne – správne je: ${it.options[it.correct]}`}>
            {it.explain}
          </Feedback>
          <button type="button" className="govuk-button" onClick={next}>
            {i === items.length - 1 ? 'Zobraziť výsledok' : 'Ďalej'}
          </button>
        </>
      )}
    </div>
  )
}

// ───────────────────────────── 3. skontroluj odkaz
function UrlParts({ url, domain, show }: { url: string; domain: string; show: boolean }) {
  if (!show) return <code className="ex-url__text">{url}</code>
  const m = url.match(/^([a-z]+:\/\/)([^/]+)(.*)$/i)
  if (!m) return <code className="ex-url__text">{url}</code>
  const [, scheme, host, rest] = m
  const at = host.lastIndexOf(domain)
  return (
    <code className="ex-url__text">
      <span className="ex-url__dim">{scheme}</span>
      {at >= 0 ? (
        <>
          <span className="ex-url__dim">{host.slice(0, at)}</span>
          <mark className="ex-url__domain">{domain}</mark>
          <span className="ex-url__dim">{host.slice(at + domain.length)}</span>
        </>
      ) : (
        host
      )}
      <span className="ex-url__dim">{rest}</span>
    </code>
  )
}

function UrlCheck({ items, onFinish }: { items: UrlItem[]; onFinish: Finish }) {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const it = items[i]
  const answered = pick !== null

  const choose = (k: number) => {
    if (answered) return
    setPick(k)
    if (k === it.correct) setScore((s) => s + 1)
  }
  const next = () => {
    if (i === items.length - 1) return onFinish(score)
    setI(i + 1)
    setPick(null)
  }

  return (
    <div className="ex-narrow">
      <Progress i={i} n={items.length} label="Odkaz" />
      {i === 0 && !answered && (
        <div className="ex-tip">
          <strong>Pravidlo:</strong> skutočná doména je posledná časť adresy pred prvým lomítkom „/“ (napr. v <code>mail.firma.sk/login</code> je to <code>firma.sk</code>).
        </div>
      )}
      <div className="ex-url">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        <UrlParts url={it.url} domain={it.realDomain} show={answered} />
      </div>
      <h2 className="govuk-heading-s ex-q">{it.question}</h2>
      <div className="ex-options">
        {it.options.map((o, k) => {
          const cls = !answered ? '' : k === it.correct ? ' is-correct' : k === pick ? ' is-wrong' : ' is-dim'
          return (
            <button key={k} type="button" className={`ex-option${cls}`} onClick={() => choose(k)} disabled={answered}>
              {o}
            </button>
          )
        })}
      </div>
      {answered && (
        <>
          <Feedback ok={pick === it.correct} title={pick === it.correct ? 'Správne' : 'Nesprávne'}>
            {it.explain}
          </Feedback>
          <button type="button" className="govuk-button" onClick={next}>
            {i === items.length - 1 ? 'Zobraziť výsledok' : 'Ďalší odkaz'}
          </button>
        </>
      )}
    </div>
  )
}

// ───────────────────────────── 4. telefonát (vetvený rozhovor)
function Dialog({ intro, nodes, onFinish }: { intro: string; nodes: DialogNode[]; onFinish: Finish }) {
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes])
  const [log, setLog] = useState<{ who: 'them' | 'me'; text: string; speaker?: string }[]>(() => {
    const s = nodes[0]
    return [{ who: 'them', text: s.line, speaker: s.speaker }]
  })
  const [cur, setCur] = useState(nodes[0].id)
  const node = byId.get(cur)!

  const choose = (text: string, next: string) => {
    const n = byId.get(next)!
    setLog((l) => [...l, { who: 'me', text }, ...(n.end ? [] : [{ who: 'them' as const, text: n.line, speaker: n.speaker }])])
    setCur(next)
  }

  return (
    <div className="ex-narrow">
      <div className="ex-tip">{intro}</div>
      <div className="ex-call">
        <div className="ex-call__head">
          <span className="ex-call__dot" />
          Prebieha hovor · neznáme číslo
        </div>
        <div className="ex-call__log">
          {log.map((m, i) => (
            <div key={i} className={`ex-msg ex-msg--${m.who}`}>
              <small>{m.who === 'me' ? 'Vy' : m.speaker || 'Volajúci'}</small>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
      {node.end ? (
        <>
          <Feedback ok={node.end === 'good'} title={node.line}>
            {node.explain}
          </Feedback>
          <button type="button" className="govuk-button" onClick={() => onFinish(node.end === 'good' ? 1 : 0)}>
            Dokončiť
          </button>
        </>
      ) : (
        <div className="ex-options">
          <p className="govuk-body-s ex-options__label">Čo odpoviete?</p>
          {node.options!.map((o) => (
            <button key={o.next + o.text} type="button" className="ex-option" onClick={() => choose(o.text, o.next)}>
              {o.text}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ───────────────────────────── 5. MFA výzvy
function Mfa({ items, onFinish }: { items: MfaItem[]; onFinish: Finish }) {
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const it = items[i]
  const ok = ans !== null && ans === it.approve

  const pick = (approve: boolean) => {
    if (ans !== null) return
    setAns(approve)
    if (approve === it.approve) setScore((s) => s + 1)
  }
  const next = () => {
    if (i === items.length - 1) return onFinish(score)
    setI(i + 1)
    setAns(null)
  }

  return (
    <div className="ex-narrow">
      <Progress i={i} n={items.length} label="Situácia" />
      <div className="ex-tip">{it.context}</div>
      <div className="ex-mfa">
        <div className="ex-mfa__app">Authenticator</div>
        <div className="ex-mfa__title">Schváliť prihlásenie?</div>
        <div className="ex-mfa__app-name">{it.prompt.app}</div>
        {it.prompt.number && (
          <div className="ex-mfa__number">
            <small>Zadajte číslo zobrazené na obrazovke</small>
            <span>{it.prompt.number === '?' ? '_ _' : it.prompt.number}</span>
          </div>
        )}
        <dl className="ex-mfa__meta">
          <dt>Miesto</dt>
          <dd>{it.prompt.place}</dd>
          <dt>Zariadenie</dt>
          <dd>{it.prompt.device}</dd>
          <dt>Čas</dt>
          <dd>{it.prompt.time}</dd>
        </dl>
        <div className="ex-mfa__btns">
          <button type="button" className={`ex-mfa__btn${ans === false ? ' is-picked' : ''}`} onClick={() => pick(false)} disabled={ans !== null}>
            Zamietnuť
          </button>
          <button type="button" className={`ex-mfa__btn ex-mfa__btn--ok${ans === true ? ' is-picked' : ''}`} onClick={() => pick(true)} disabled={ans !== null}>
            Schváliť
          </button>
        </div>
      </div>
      {ans !== null && (
        <>
          <Feedback ok={ok} title={`${ok ? 'Správne' : 'Nesprávne'} – ${it.approve ? 'správne je schváliť' : 'správne je zamietnuť'}`}>
            {it.explain}
          </Feedback>
          <button type="button" className="govuk-button" onClick={next}>
            {i === items.length - 1 ? 'Zobraziť výsledok' : 'Ďalšia situácia'}
          </button>
        </>
      )}
    </div>
  )
}

// ───────────────────────────── 6. silné heslo (všetko len v prehliadači)
function Strength({ pw }: { pw: string }) {
  const e = estimatePassword(pw)
  if (!e) return null
  return (
    <div className={`ex-pw ex-pw--${e.level}`}>
      <div className="ex-pw__bar">
        {[0, 1, 2, 3, 4].map((k) => (
          <span key={k} className={k <= e.level ? 'on' : ''} />
        ))}
      </div>
      <div className="ex-pw__label">
        <strong>{e.label}</strong> · prelomenie: <strong>{e.time}</strong>
      </div>
      {e.notes.length > 0 && (
        <ul className="ex-pw__notes">
          {e.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Password({ onFinish }: { onFinish: Finish }) {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [strong, setStrong] = useState(false)
  const e = estimatePassword(pw)
  if (e && e.level >= 3 && !strong) setStrong(true)

  return (
    <div className="ex-narrow">
      <div className="ex-tip ex-tip--warn">
        <strong>Nezadávajte svoje skutočné heslo.</strong> Nič sa neodosiela ani neukladá – výpočet beží len vo vašom prehliadači.
      </div>

      <h2 className="govuk-heading-m">1. Ako dlho by trvalo prelomiť tieto heslá?</h2>
      <p className="govuk-body">Odhad pre útočníka, ktorý skúša 10 miliárd hesiel za sekundu a pozná bežné slová a vzory.</p>
      <table className="govuk-table ex-pw-table">
        <thead className="govuk-table__head">
          <tr className="govuk-table__row">
            <th className="govuk-table__header">Heslo</th>
            <th className="govuk-table__header">Hodnotenie</th>
            <th className="govuk-table__header">Prelomenie</th>
          </tr>
        </thead>
        <tbody className="govuk-table__body">
          {PASSWORD_EXAMPLES.map((p) => {
            const r = estimatePassword(p)!
            return (
              <tr key={p} className="govuk-table__row">
                <td className="govuk-table__cell">
                  <code>{p}</code>
                </td>
                <td className="govuk-table__cell">
                  <span className={`ex-pw-tag ex-pw-tag--${r.level}`}>{r.label}</span>
                </td>
                <td className="govuk-table__cell">{r.time}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <h2 className="govuk-heading-m">2. Poskladajte si vlastnú heslovú frázu</h2>
      <p className="govuk-body">
        Spojte aspoň 4 slová, ktoré spolu nesúvisia, a vytvorte si z nich obraz, ktorý si zapamätáte – napríklad <code>sova-kľúč-polievka-tramvaj</code>. Vyskúšajte to tu:
      </p>
      <div className="govuk-form-group">
        <label className="govuk-label" htmlFor="pw-try">
          Skúšobné heslo
        </label>
        <div className="ex-pw-input">
          <input
            id="pw-try"
            className="govuk-input"
            type={show ? 'text' : 'password'}
            autoComplete="off"
            spellCheck={false}
            data-lpignore="true"
            data-1p-ignore="true"
            value={pw}
            onChange={(ev) => setPw(ev.target.value)}
          />
          <button type="button" className="govuk-button govuk-button--secondary" onClick={() => setShow((s) => !s)}>
            {show ? 'Skryť' : 'Zobraziť'}
          </button>
        </div>
      </div>
      <Strength pw={pw} />

      <div className="govuk-button-group ex-pw-finish">
        <button type="button" className="govuk-button" disabled={!strong} onClick={() => onFinish(1)}>
          Dokončiť cvičenie
        </button>
        {!strong && <span className="govuk-body-s">Cvičenie dokončíte, keď vyskúšate aspoň jedno silné heslo.</span>}
      </div>
    </div>
  )
}
