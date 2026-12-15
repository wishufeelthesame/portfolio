import { Stage } from '../../stageshow/kit/stage'
import { useEffect, useRef, useState } from 'react'
import { Check } from '../../stageshow/kit/parts/Check'
import type { Act } from '../../stageshow/kit/act'
import { useReducedMotion } from '../../stageshow/kit/reduced-motion'
import { PlayToggle } from './PlayToggle'
import './strength-stage.css'

// 홈 "핵심 역량" 칸마다 붙는 작은 개념 도식. 근거: docs/site-motion/home/strengths/REHEARSAL.md
// 화면 글자는 src/data/profile.ts · src/data/pdf/*.ts 에 있는 용어만 쓴다(출처는 각 장면 주석).
// 재생: 화면에 보이는 동안 계속 반복. 화면 밖·탭 숨김이면 Stage 가 멈추고, reduced-motion 이면 poster(끝 장면) 정지 화면.
// 도식을 누르면(클릭·Enter·Space) 정지해 끝 장면을 보이고, 다시 누르면 재개.
// initial 과 poster 가 같아서 하이드레이션 순간 장면이 바뀌지 않는다. 스크립트 첫 박자가 "비우기"(보이는 원인)다.

export type StrengthKind = 'lock' | 'async' | 'guard'

const W = 320
const H = 192
const HOLD = 2200 // 끝 장면(결과)을 보여 주는 시간. 그 뒤 처음부터 다시

// first: 이 칸에서 처음 도는 회차. 판은 첫 시작 장면이 놓인 뒤에 나타난다
type Gate = { played: boolean; show: () => void }
const looped = <S,>(story: (a: Act<S>, first: boolean, gate: Gate) => Promise<void>, gate: Gate) => async (a: Act<S>) => {
  const first = !gate.played
  gate.played = true
  try {
    await story(a, first, gate)
  } finally {
    if (first) gate.show() // 첫 재생이 중간에 끊겨도 판은 보이게
  }
  await a.wait(HOLD)
}

/* ── 1. 동시성·데이터 정합성: 같은 행에 들어온 두 요청이 행 잠금으로 한 번에 하나씩 (ieum.ts features[1].problem·work) ── */
type Pos = 'start' | 'wait' | 'slot' | 'done'
type LS = { hide: boolean; p1: Pos; p2: Pos; c1: boolean; c2: boolean; lock: boolean }
const L_END: LS = { hide: false, p1: 'done', p2: 'done', c1: true, c2: true, lock: false }
// 알약(요청) 왼쪽 위 좌표. 둘이 양쪽 밖에서 동시에 잠금 자리(카드 아래)로 들어오고, 늦은 쪽은 그 뒤에 겹쳐 줄 선다.
// 끝난 요청은 위로 올라가 처리 순서대로 쌓인다. 카드는 무대 가운데, 사방 같은 여백으로 다 보인다
const PILL: Record<Pos, [number, number][]> = {
  start: [[-200, 132], [330, 132]],
  wait: [[72, 142], [72, 142]],
  slot: [[72, 132], [72, 132]],
  done: [[72, 48], [72, 80]],
}
const L_START: Partial<LS> = { p1: 'start', p2: 'start', c1: false, c2: false, lock: false }
// first: 처음 붙는 순간(Stage 가 자리 잡는 동안 전환이 꺼져 있고 판은 아직 투명)이라 바로 시작 장면으로. 다시 재생은 흐려졌다 나타난다
const lockScript = async (a: Act<LS>, first: boolean, gate: Gate) => {
  if (first) {
    await a.set(L_START)
    gate.show()
  }
  else {
    a.set({ hide: true })
    await a.wait(320)
    a.set(L_START)
    await a.wait(60)
    a.set({ hide: false })
  }
  await a.wait(700)
  // 두 요청이 동시에 같은 행으로: 하나는 잠금을 얻고, 하나는 줄을 선다
  a.set({ p1: 'slot', p2: 'wait', lock: true })
  await a.wait(1500)
  a.set({ c1: true })
  await a.wait(600)
  a.set({ p1: 'done', lock: false })
  await a.wait(450)
  a.set({ p2: 'slot', lock: true })
  await a.wait(1500)
  a.set({ c2: true })
  await a.wait(600)
  a.set({ p2: 'done', lock: false })
}

function LockIcon({ closed }: { closed: boolean }) {
  return (
    <svg className="pst-lock" data-closed={closed || undefined} viewBox="0 0 16 16" width="14" height="14" aria-hidden>
      <path className="pst-lock__shackle" d="M5 7.5v-2a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="3" y="7" width="10" height="7.5" rx="1.6" fill="currentColor" />
    </svg>
  )
}

function Pill({ at, label, on, pending, hide, waiting }: { at: [number, number]; label: string; on: boolean; pending: boolean; hide: boolean; waiting?: boolean }) {
  return (
    <div className="pst-pill" data-hide={hide || undefined} data-waiting={waiting || undefined} style={{ transform: `translate(${at[0]}px, ${at[1]}px) scale(${waiting ? 0.94 : 1})` }}>
      <span>{label}</span>
      <Check on={on} pending={pending} size={14} />
    </div>
  )
}

function LockScene({ gate, paused }: SceneProps) {
  const [script] = useState(() => looped(lockScript, gate))
  return (
    <Stage<LS> width={W} height={H} initial={L_END} poster={L_END} script={paused ? undefined : script} play="loop" fill className="pst pst--lock">
      {(s) => (
        <>
          <div className="pst-card pst-row-card">
            <div className="pst-card__head">
              <LockIcon closed={s.lock} />
              <span>연차 행</span>
              <span className="pst-badge" data-on={s.lock || undefined}>행 잠금</span>
            </div>
            <div className="pst-slot" />
            <p className="pst-card__foot">한 번에 하나씩</p>
          </div>
          {/* 뒤에 그려야 카드 위로 지나간다. 2번이 먼저 그려져 줄 선 자리에서 1번 뒤에 깔린다 */}
          <Pill at={PILL[s.p2][1]} label="요청 2" on={s.c2} pending={s.p2 === 'slot' && !s.c2} hide={s.hide} waiting={s.p2 === 'wait'} />
          <Pill at={PILL[s.p1][0]} label="요청 1" on={s.c1} pending={s.p1 === 'slot' && !s.c1} hide={s.hide} />
        </>
      )}
    </Stage>
  )
}

/* ── 2. 비동기 처리·장애 격리: 업로드 접수는 202 로 바로 답하고, 무거운 검열·인코딩은 큐에서 뒤에 처리 (gamerin.ts features[2]) ── */
type AS = { hide: boolean; sent: boolean; queued: boolean; work: boolean; done: boolean }
const A_END: AS = { hide: false, sent: true, queued: true, work: true, done: true }
const A_START: Partial<AS> = { sent: false, queued: false, work: false, done: false }
const asyncScript = async (a: Act<AS>, first: boolean, gate: Gate) => {
  if (first) {
    await a.set(A_START)
    gate.show()
  }
  else {
    a.set({ hide: true })
    await a.wait(320)
    a.set(A_START)
    await a.wait(60)
    a.set({ hide: false })
  }
  await a.wait(700)
  // 요청이 들어가자마자 202 가 돌아오고, 같은 순간 작업이 큐에 줄 선다
  a.set({ sent: true, queued: true })
  await a.wait(1100)
  a.set({ work: true })
  await a.wait(2000)
  a.set({ done: true })
}

function AsyncScene({ gate, paused }: SceneProps) {
  const [script] = useState(() => looped(asyncScript, gate))
  return (
    <Stage<AS> width={W} height={H} initial={A_END} poster={A_END} script={paused ? undefined : script} play="loop" fill className="pst pst--async">
      {(s) => (
        <>
          {/* 카드 하나에 왼쪽은 요청과 응답, 오른쪽은 큐 */}
          <div className="pst-card pst-queue-card">
            <div className="pst-card__head pst-req-head">
              <span>요청</span>
            </div>
            <div className="pst-card__head pst-queue-head">
              <span>큐</span>
            </div>
            <div className="pst-pill pst-pill--req" data-hide={s.hide || undefined}>
              <span>업로드</span>
            </div>
            <div className="pst-pill pst-pill--res" data-hide={s.hide || !s.sent || undefined} data-in={s.sent || undefined}>
              <span className="pst-code">202</span>
            </div>
            <div className="pst-job" data-hide={s.hide || !s.queued || undefined} data-in={s.queued || undefined}>
              <Check on={s.done} pending={s.work && !s.done} size={14} />
              <span className="pst-job__label">작업</span>
              <span className="pst-job__what" data-on={s.work || undefined}>검열·인코딩</span>
            </div>
            <div className="pst-job pst-job--filler" aria-hidden>
              <span className="pst-dot" />
              <span className="pst-bar" style={{ width: 64 }} />
            </div>
            <div className="pst-job pst-job--filler" aria-hidden>
              <span className="pst-dot" />
              <span className="pst-bar" style={{ width: 44 }} />
            </div>
          </div>
        </>
      )}
    </Stage>
  )
}

/* ── 3. 보안 경계·배포 자동화: 프록시 로그에서 결제 토큰을 지우고(gamerin.ts features[1].work), 배포 스크립트가 빌드·기동·검사·재적용을 차례로 (gamerin.ts features[2].work) ── */
type GS = { cut: number; step: number }
const G_END: GS = { cut: 2, step: 4 }
const STEPS = ['빌드', '기동', '검사', '재적용']
const guardScript = async (a: Act<GS>, first: boolean, gate: Gate) => {
  // 다시 재생: 카드는 그대로 두고 지운 줄과 체크만 되돌린다(체크는 지워지지 않고 흐려진다)
  await a.set({ cut: 0, step: 0 })
  if (first) gate.show()
  await a.wait(900)
  a.set({ cut: 1 })
  await a.wait(220)
  a.set({ cut: 2 })
  await a.wait(900)
  for (let i = 1; i <= STEPS.length; i++) {
    a.set({ step: i })
    await a.wait(520)
  }
}

function GuardScene({ gate, paused }: SceneProps) {
  const [script] = useState(() => looped(guardScript, gate))
  return (
    <Stage<GS> width={W} height={H} initial={G_END} poster={G_END} script={paused ? undefined : script} play="loop" fill className="pst pst--guard">
      {(s) => (
        <>
          <div className="pst-card pst-guard-card">
            <div className="pst-card__head">
              <span>프록시 로그</span>
            </div>
            <div className="pst-log">
              <span className="pst-bar" style={{ width: 36 }} />
              {['pg_token', 'Referer'].map((t, i) => (
                <span key={t} className="pst-token" data-cut={s.cut > i || undefined}>
                  {t}
                </span>
              ))}
            </div>
            <div className="pst-card__head pst-card__head--split">
              <span>배포 스크립트</span>
            </div>
            <ol className="pst-steps">
              {STEPS.map((t, i) => (
                <li key={t} data-on={s.step > i || undefined}>
                  <Check on={s.step > i} size={14} />
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </>
      )}
    </Stage>
  )
}

// paused: 스크립트를 빼면 Stage 가 poster(끝 장면)로 멈춘다
type SceneProps = { gate: Gate; paused: boolean }
const SCENES = { lock: LockScene, async: AsyncScene, guard: GuardScene }

export default function StrengthStage({ kind, label }: { kind: StrengthKind; label: string }) {
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  // 버튼은 붙은 뒤에만 그린다(서버 렌더·JS 꺼짐·reduced-motion 에선 누를 게 없다)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const gate = useRef<Gate>({ played: false, show: () => setReady(true) }).current
  // 스크립트가 안 도는 reduced-motion 은 바로 보인다
  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)))
    return () => cancelAnimationFrame(id)
  }, [])
  const Scene = SCENES[kind]
  return (
    <figure className="pst-host" aria-label={label}>
      <div className="pst-frame" data-ready={ready || undefined}>
        <div className="pst-scene" aria-hidden="true">
          <Scene gate={gate} paused={paused} />
        </div>
        {mounted && !reduced && <PlayToggle playing={!paused} small onToggle={() => setPaused((p) => !p)} />}
      </div>
    </figure>
  )
}
