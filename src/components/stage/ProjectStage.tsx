import { Stage } from '../../stageshow/kit/stage'
import { useEffect, useState, type ReactNode } from 'react'
import { Window } from '../../stageshow/kit/window'
import { States } from '../../stageshow/kit/motion/States'
import { Collapse } from '../../stageshow/kit/motion/Collapse'
import { Connector } from '../../stageshow/kit/motion/Connector'
import { Check } from '../../stageshow/kit/parts/Check'
import type { Act } from '../../stageshow/kit/act'
import type { Rect } from '../../stageshow/kit/measure'
import { useReducedMotion } from '../../stageshow/kit/reduced-motion'
import { PlayToggle } from './PlayToggle'
import type { StageSlug } from './stage-shots'
import './project-stage-scene.css'

// 상세 페이지 맨 위 소개 연출. 근거: docs/site-motion/project/scenarios.md (G1, I1 확정)
// 스크린샷 밖 글자는 src/data/pdf/*.ts 의 문장만 쓴다. 출처는 각 문구 옆 주석.
// 스크린샷 좌표는 원본 화면 1440×900 CSS px 기준.

type Cam = { ox: number; oy: number; k: number }
type Spot = [x: number, y: number, w: number, h: number, view: string]
type Layout = 'wide' | 'compact'

const W = { wide: { w: 704, h: 400 }, compact: { w: 335, h: 300 } }
// 창(Window) 위치: 넓은 판은 왼쪽 위에서 시작해 아래로 잘리고, 오른쪽 열은 위성 카드 자리
const WIN = {
  wide: { x: 24, y: 24, w: 500, h: 420 },
  compact: { x: 12, y: 12, w: 360, h: 330 },
}
const BAR = 38

/** 원본 화면 좌표의 사각형을 무대 좌표로 */
const project = (r: Spot, cam: Cam, layout: Layout): Rect => {
  const win = WIN[layout]
  return { x: win.x + (r[0] - cam.ox) * cam.k, y: win.y + BAR + (r[1] - cam.oy) * cam.k, width: r[2] * cam.k, height: r[3] * cam.k }
}

// aim 을 주면 그 칸만 그린다(커서가 갈 칸만 있어야, 카메라가 움직이는 동안 보이지 않는 칸이 창 가장자리에 걸리지 않는다)
function Shots({ shots, view, cam, spots, aim }: { shots: Record<string, string>; view: string; cam: Cam; spots: Record<string, Spot>; aim?: string }) {
  return (
    <div className="pss-viewport">
      <div className="pss-canvas" style={{ transform: `translate(${-cam.ox * cam.k}px, ${-cam.oy * cam.k}px) scale(${cam.k})` }}>
        {Object.entries(shots).map(([name, src]) => (
          <img key={name} src={src} alt="" width={1440} height={900} decoding="sync" className="pss-shot" data-on={name === view || undefined} draggable={false} />
        ))}
        {Object.entries(spots).filter(([name, r]) => r[4] === view && (aim === undefined || name === aim)).map(([name, [x, y, w, h]]) => (
          <span key={name} data-target={name} data-cursor="pointer" className="pss-spot" style={{ left: x, top: y, width: w, height: h }} />
        ))}
      </div>
    </div>
  )
}

/* ───────────── GamerIN: 검증된 전적 → 멤버십 → AI 주간 리포트 (무한 반복) ───────────── */
// 반복의 시작과 끝이 같은 장면(리포트 + 위성 3줄)이라 서버 렌더 poster 에서 이음매 없이 재생이 붙는다.
// 처음으로 돌아가는 것도 원인이 보이게: 화면이 물러나고 커서가 사이드바 '프로필'을 누른다.

type GS = { view: 'profile' | 'report'; cam: 0 | 1 | 2; sat: 1 | 2 | 3; link: boolean }

const G_SPOTS: Record<string, Spot> = {
  tier: [400, 658, 128, 60, 'profile'], // 프로필 전적 탭 R6 티어 칸
  menu: [123, 416, 216, 44, 'profile'], // 사이드바 '멤버십'
  profile: [123, 368, 216, 44, 'report'], // 리포트 화면 사이드바 '프로필'
}
// 0: 프로필, 1: 리포트 쪽으로 다가감, 2: 리포트에서 물러나 사이드바가 보임
const G_CAMS: Record<Layout, [Cam, Cam, Cam]> = {
  wide: [{ ox: 108, oy: 268, k: 0.7 }, { ox: 386, oy: 262, k: 0.78 }, { ox: 108, oy: 268, k: 0.7 }],
  compact: [{ ox: 112, oy: 380, k: 0.6 }, { ox: 392, oy: 270, k: 0.62 }, { ox: 112, oy: 300, k: 0.6 }],
}
const G_POSTER: GS = { view: 'report', cam: 1, sat: 3, link: false }
const G_REST = { wide: { x: 460, y: 220 }, compact: { x: 90, y: 250 } }

async function gamerinScript(a: Act<GS>, lead = 2200) {
  await a.wait(lead)
  // 처음으로: 물러나서 '프로필'
  await a.set({ cam: 2 })
  await a.wait(700)
  await a.move('profile')
  await a.wait(200)
  await a.click()
  await a.set({ view: 'profile', cam: 0, sat: 1 })
  await a.wait(900)
  await a.set({ link: true })
  a.mark('tier')
  await a.move('tier')
  await a.wait(1600)
  await a.set({ link: false })
  await a.move('menu')
  await a.wait(250)
  a.mark('menu')
  await a.click()
  await a.set({ view: 'report' })
  await a.wait(900)
  a.mark('report')
  await a.set({ cam: 1, sat: 2 })
  await a.move(G_REST[a.layout])
  await a.wait(1800)
  a.mark('fallback')
  await a.set({ sat: 3 })
}

export function GamerinScene({ shots, paused, preview }: SceneProps) {
  return (
    <Stage<GS>
      width={W.wide.w}
      height={preview ? PREVIEW_H : W.wide.h}
      compact={preview ? undefined : { below: 560, width: W.compact.w, height: W.compact.h }}
      initial={G_POSTER}
      poster={G_POSTER}
      script={paused ? undefined : preview ? gamerinPreview : gamerinScript}
      play={preview ? 'once' : 'loop'}
      fill={preview}
      cursor={{ at: G_REST, ripple: true }}
      className={`pss pss--gamerin${preview ? ' pss--preview' : ''}`}
    >
      {(s, _rect, layout) => {
        const cam = G_CAMS[layout][s.cam]
        const target = project(G_SPOTS.tier, G_CAMS[layout][0], layout)
        return (
          <>
            <Window className="pss-window">
              <Shots shots={shots} view={s.view} cam={cam} spots={G_SPOTS} />
            </Window>
            <div className="pss-sat" data-target="sat">
              {/* 두 문구를 한 칸에 겹쳐 두고 바꾼다: 상자 크기가 변하지 않아 튀지 않는다 */}
              <States
                value={s.sat === 1 ? 'tier' : 'report'}
                align="start"
                states={{
                  // gamerin.ts intro
                  tier: <p className="pss-sat-title">게임 API로 검증된<br />티어와 전적</p>,
                  report: (
                    <span>
                      {/* gamerin.ts features[0].title, features[0].work[0] */}
                      <p className="pss-sat-title">AI 주간 전적 리포트</p>
                      <p className="pss-sat-line">매주 월요일 04:00 KST</p>
                    </span>
                  ),
                }}
              />
              <Collapse open={s.sat === 3}>
                {/* gamerin.ts features[0].work[2] */}
                <p className="pss-sat-line pss-sat-more">실패 시 규칙 기반 문장으로 대체</p>
              </Collapse>
            </div>
            {layout === 'wide' && (
              <Connector
                from={{ x: SAT_X, y: SAT_Y + 26 }}
                to={{ x: target.x + target.width, y: target.y + target.height / 2 }}
                show={s.link && s.view === 'profile'}
                dots="end"
              />
            )}
          </>
        )
      }}
    </Stage>
  )
}

/* ───────────── 이음: 채팅 서버 → 기안 제출 → 결재함 → 문서 상세(결과) (무한 반복) ───────────── */
// 시작(poster)과 반복 시작은 채팅 장면. 사이드바 '결재'로 넘어가 새 기안을 올리고, 문서 상세 결과(체크 두 개)에서 끝난 뒤 채팅으로 되돌아간다.
// 채팅 시나리오: docs/site-motion/project/ieum-chat-scenarios.md B안.
// 결재 화면(김서연 계정)과 채팅 화면(박준호 계정)은 다른 계정 스크린샷이라 사이드바 '소통' 배지 수가 다르다(7, 2).
// 화면을 바꿀 때는 카메라가 사이드바를 먼저 화면 밖으로 옮긴 뒤 크로스페이드해, 두 배지가 바뀌는 순간이 보이지 않게 한다. 헤더(사용자 이름)도 늘 화면 밖.

type IView = 'write' | 'inbox' | 'detail' | 'chat'
type IS = { view: IView; cam: 0 | 1 | 2 | 3 | 4 | 5 | 6; c1: boolean; c2: boolean; link: boolean; sat: 'approval' | 'rooms' | 'send' | 'verified'; aim: string; satOff: boolean }

const I_SPOTS: Record<string, Spot> = {
  approve: [8, 140, 60, 52, 'chat'], // 채팅 화면 사이드바 '결재'
  compose: [1336, 106, 75, 32, 'inbox'], // 결재함 오른쪽 위 '기안 작성'
  submit: [831, 660, 62, 38, 'write'], // 기안 작성 '제출'
  row: [122, 545, 250, 24, 'inbox'], // 휴가 신청서 - 2026-12-10 ~ 2026-12-11
}
const I_HISTORY: Spot = [796, 690, 100, 64, 'detail'] // 결재 이력의 승인 줄(연결선 끝)
// 0: 기안 작성, 1: 결재함, 2: 문서 상세, 3: 결재함 오른쪽 위('기안 작성'), 4: 그룹 대화 기록,
// 5: 채팅 방 목록(사이드바·헤더 밖), 6: 채팅 화면 왼쪽(사이드바 '결재')
type ICams = [Cam, Cam, Cam, Cam, Cam, Cam, Cam]
const I_CAMS: Record<Layout, ICams> = {
  wide: [
    { ox: 88, oy: 250, k: 0.6 }, { ox: 88, oy: 110, k: 0.6 }, { ox: 88, oy: 337, k: 0.6 }, { ox: 680, oy: 60, k: 0.6 },
    { ox: 440, oy: 96, k: 0.6 }, { ox: 96, oy: 80, k: 0.6 }, { ox: 0, oy: 80, k: 0.6 },
  ],
  compact: [
    { ox: 370, oy: 300, k: 0.6 }, { ox: 96, oy: 180, k: 0.6 }, { ox: 640, oy: 484, k: 0.6 }, { ox: 1140, oy: 60, k: 0.6 },
    { ox: 440, oy: 96, k: 0.6 }, { ox: 84, oy: 64, k: 0.6 }, { ox: 0, oy: 80, k: 0.6 },
  ],
}
// 미리보기 판(704×440)은 40px 더 길어서, 문서 상세 카메라를 올려야 스크린샷 아래 회색 띠가 안 보인다(900 - 378/0.6 = 270)
const I_CAMS_PREVIEW: ICams = [...I_CAMS.wide]
I_CAMS_PREVIEW[2] = { ox: 88, oy: 270, k: 0.6 }
const I_POSTER: IS = { view: 'chat', cam: 5, c1: false, c2: false, link: false, sat: 'rooms', aim: '', satOff: false }
const I_REST = { wide: { x: 300, y: 370 }, compact: { x: 70, y: 270 } }

// 미리보기는 채팅 카드를 조금 짧게 노출하고 결재 결과에서 멈춘다.
async function ieumScript(a: Act<IS>, preview = false) {
  a.mark('chat')
  await a.wait(preview ? 1550 : 1900)
  await a.set({ sat: 'send', cam: 4 })
  a.mark('chat-send')
  await a.wait(preview ? 1550 : 1850)
  await a.set({ sat: 'verified' })
  a.mark('chat-verified')
  await a.wait(preview ? 1650 : 1950)
  await a.wait(350)
  // 사이드바 '결재'로 넘어가 새 기안
  await a.set({ cam: 6 })
  await a.wait(1000)
  await a.set({ aim: 'approve' })
  await a.move('approve')
  await a.wait(200)
  await a.click()
  // 좁은 판에서는 위성 카드가 '기안 작성' 버튼을 덮어서, 버튼을 누를 동안만 카드를 잠깐 거둔다
  await a.set({ cam: 3, aim: '', satOff: a.layout === 'compact' })
  await a.wait(560)
  await a.set({ view: 'inbox', sat: 'approval' })
  await a.wait(700)
  await a.set({ aim: 'compose' })
  await a.move('compose')
  await a.wait(200)
  await a.click()
  await a.set({ view: 'write', cam: 0, aim: '', satOff: false })
  await a.wait(1200)
  a.mark('write')
  await a.set({ aim: 'submit' })
  await a.move('submit')
  await a.wait(300)
  await a.click()
  await a.set({ view: 'inbox', cam: 1, aim: '' })
  await a.wait(1300)
  a.mark('inbox')
  await a.set({ aim: 'row' })
  await a.move('row')
  await a.wait(300)
  await a.click()
  await a.set({ view: 'detail', aim: '' })
  await a.wait(500)
  await a.set({ cam: 2 })
  await a.move(I_REST[a.layout])
  a.mark('detail')
  await a.wait(700)
  await a.set({ link: true })
  await a.wait(700)
  await a.set({ c1: true })
  await a.wait(600)
  await a.set({ c2: true })
  a.mark('done')
  if (preview) return
  await a.wait(2400)
  // 결과 → 처음(채팅). 두 카메라(2, 5) 모두 사이드바·헤더가 화면 밖이라 배지 수(7, 2)가 바뀌는 순간이 안 보인다
  await a.set({ link: false })
  await a.wait(400)
  await a.set({ view: 'chat', cam: 5, sat: 'rooms' })
  await a.wait(500)
  await a.set({ c1: false, c2: false }) // 위성 카드가 채팅 문구로 바뀐 뒤라 체크 풀림이 안 보인다
  await a.wait(700)
}

export function IeumScene({ shots, paused, preview }: SceneProps) {
  return (
    <Stage<IS>
      width={W.wide.w}
      height={preview ? PREVIEW_H : W.wide.h}
      compact={preview ? undefined : { below: 560, width: W.compact.w, height: W.compact.h }}
      initial={I_POSTER}
      poster={I_POSTER}
      script={paused ? undefined : preview ? ieumPreview : ieumScript}
      play={preview ? 'once' : 'loop'}
      fill={preview}
      cursor={{ at: I_REST, ripple: true }}
      className={`pss pss--ieum${preview ? ' pss--preview' : ''}`}
    >
      {(s, rect, layout) => {
        const cam = (preview ? I_CAMS_PREVIEW : I_CAMS[layout])[s.cam]
        const history = project(I_HISTORY, cam, layout)
        const sat = rect('sat')
        return (
          <>
            <Window className="pss-window">
              <Shots shots={shots} view={s.view} cam={cam} spots={I_SPOTS} aim={s.aim} />
            </Window>
            <div className="pss-sat" data-target="sat" data-off={s.satOff || undefined}>
              <States
                value={s.sat}
                align="start"
                states={{
                  // ieum.ts features[1].work[1]: 최종 승인 시 휴가는 연차 차감·일정 등록
                  approval: (
                    <span>
                      <p className="pss-sat-title">최종 승인 시</p>
                      <p className="pss-sat-check"><Check on={s.c1} size={16} />연차 차감</p>
                      <p className="pss-sat-check"><Check on={s.c2} size={16} />일정 등록</p>
                    </span>
                  ),
                  // ieum.ts features[2].role, work[0]
                  rooms: (
                    <span>
                      <p className="pss-sat-title">WebSocket 서버와 REST API</p>
                      <p className="pss-sat-line">1:1 기존 방 재사용 · 그룹 방 생성</p>
                      <p className="pss-sat-line">참여자 목록 조회 · <span translate="no">company_id</span> 격리</p>
                    </span>
                  ),
                  // ieum.ts features[2].work[1]
                  send: (
                    <span>
                      <p className="pss-sat-title">WebSocket으로 텍스트 메시지를 전송</p>
                      <p className="pss-sat-line">별도 HTTP API로 10&nbsp;MB 이하 JPG·PNG 이미지를 업로드·저장</p>
                    </span>
                  ),
                  // ieum.ts features[2].outcome
                  verified: (
                    <span>
                      <p className="pss-sat-title">세션별 비동기 대기열 · 메시지 멱등 키</p>
                      <p className="pss-sat-line">방 전체 지연 위험과 중복 전송을 제거</p>
                    </span>
                  ),
                }}
              />
            </div>
            {layout === 'wide' && (
              <Connector from={{ x: SAT_X + 16, y: sat.y + sat.height }} to={{ x: SAT_X + 16, y: history.y + 34 }} show={s.link && s.view === 'detail' && s.cam === 2} dots="end" />
            )}
          </>
        )
      }}
    </Stage>
  )
}

/* ───────────── 이음여행: 홈 → 예약 신청 → 신청 완료 → (다른 창) 관리자 환불 이체 완료 (무한 반복) ───────────── */
// 창이 둘이다. 고객 창(홈·신청·완료)과 관리자 창(환불)은 계정도 예약도 다르므로, 클릭으로 잇지 않고 관리자 창이 앞으로 올라온다.
// 홈 → 신청도 실제로는 상품을 거치는 길이라 커서 없이 카메라만 옮긴다. 커서는 실제로 그 화면으로 이어지는 버튼만 누른다.
// 처음으로 돌아갈 때는 관리자 사이드바의 '고객 화면 보기'(홈으로 가는 실제 링크)를 누른다. 고객 창은 그 뒤에 가려진 동안 홈으로 되돌려 둔다.

type TView = 'home' | 'apply' | 'complete' | 'refunds' | 'confirm' | 'done'
type TCam = 'home' | 'apply' | 'complete' | 'list' | 'button' | 'dialog' | 'submit' | 'exit'
type TS = {
  view: TView; cam: TCam // 고객 창
  admin: boolean; aview: TView; acam: TCam // 관리자 창: 앞에 나와 있는지, 화면, 카메라
  sat: 'home' | 'apply' | 'lookup' | 'refund'; satOff: boolean; aim: string; link: boolean; c1: boolean; c2: boolean
}

const T_SPOTS: Record<string, Spot> = {
  submit: [948, 347, 312, 48, 'apply'], // 신청서 '예약 신청하기'
  transfer: [1237, 425, 89, 40, 'refunds'], // 환불 91번 '이체 확인'
  record: [828, 733, 131, 40, 'confirm'], // 이체 확인 창 '이체 완료 기록'
  exit: [16, 850, 192, 34, 'done'], // 관리자 사이드바 '고객 화면 보기'
}
const T_NUMBER: Spot = [582, 325, 277, 36, 'complete'] // 신청 완료의 예약번호(연결선 끝)
// 목록(list)은 이체 전후에 같은 카메라라 '모두 2건 → 1건'과 91번 줄이 빠진 것이 그대로 비교된다
const T_CAMS: Record<Layout, Record<TCam, Cam>> = {
  wide: {
    home: { ox: 90, oy: 0, k: 0.42 }, apply: { ox: 524, oy: 76, k: 0.585 }, complete: { ox: 328, oy: 96, k: 0.58 },
    list: { ox: 0, oy: 12, k: 0.6 }, button: { ox: 607, oy: 60, k: 0.6 }, dialog: { ox: 352, oy: 267, k: 0.6 }, submit: { ox: 352, oy: 267, k: 0.6 }, exit: { ox: 0, oy: 337, k: 0.6 },
  },
  compact: {
    home: { ox: 90, oy: 12, k: 0.375 }, apply: { ox: 900, oy: 232, k: 0.72 }, complete: { ox: 358, oy: 180, k: 0.46 },
    list: { ox: 230, oy: 328, k: 0.56 }, button: { ox: 950, oy: 354, k: 0.66 }, dialog: { ox: 451, oy: 100, k: 0.6 }, submit: { ox: 451, oy: 412, k: 0.6 }, exit: { ox: 0, oy: 480, k: 0.6 },
  },
}
const T_POSTER: TS = { view: 'home', cam: 'home', admin: false, aview: 'refunds', acam: 'list', sat: 'home', satOff: false, aim: '', link: false, c1: false, c2: false }
const T_REST = { wide: { x: 440, y: 384 }, compact: { x: 316, y: 128 } }

async function tourScript(a: Act<TS>, preview = false) {
  const compact = a.layout === 'compact'
  a.mark('home')
  await a.wait(preview ? 1000 : 1500)
  await a.set({ view: 'apply', cam: 'apply', sat: 'apply' })
  a.mark('apply')
  await a.wait(preview ? 2300 : 2500)
  await a.set({ aim: 'submit' })
  await a.move({ at: 'submit', x: 0.8, y: 0.6 })
  await a.wait(250)
  await a.click()
  await a.set({ view: 'complete', cam: 'complete', sat: 'lookup', aim: '' })
  await a.wait(500)
  await a.move(T_REST[a.layout])
  await a.wait(500)
  a.mark('complete')
  await a.set({ link: true })
  await a.wait(preview ? 1800 : 2100)
  // 다른 창(관리자)이 앞으로
  await a.set({ link: false })
  await a.wait(200)
  await a.set({ admin: true, sat: 'refund' })
  a.mark('admin')
  await a.wait(1700)
  await a.set({ acam: 'button' })
  await a.wait(1100)
  await a.set({ aim: 'transfer' })
  await a.move({ at: 'transfer', x: 0.86, y: 0.7 })
  await a.wait(200)
  await a.click()
  await a.set({ aview: 'confirm', acam: 'dialog', aim: '' })
  a.mark('confirm')
  await a.wait(compact ? 1700 : 1400)
  if (compact) {
    // 좁은 판에서는 위성 카드가 '이체 완료 기록' 버튼을 덮어서, 누를 동안만 카드를 거둔다
    await a.set({ acam: 'submit', satOff: true })
    await a.wait(1100)
  }
  await a.set({ aim: 'record' })
  await a.move({ at: 'record', x: 0.9, y: 0.7 })
  await a.wait(250)
  await a.click()
  await a.set({ aview: 'done', acam: 'list', aim: '', satOff: false })
  await a.wait(500)
  await a.move(T_REST[a.layout])
  await a.wait(600)
  await a.set({ c1: true })
  await a.wait(500)
  await a.set({ c2: true })
  a.mark('done')
  if (preview) return
  await a.snap({ view: 'home', cam: 'home' }, 'customer') // 고객 창은 관리자 창 뒤에 가려져 있다
  await a.wait(2100)
  await a.set({ acam: 'exit' })
  await a.wait(1100)
  await a.set({ aim: 'exit' })
  await a.move({ at: 'exit', x: 0.5, y: 0.6 })
  await a.wait(200)
  await a.click()
  await a.set({ aview: 'home', acam: 'home', sat: 'home', aim: '' })
  await a.wait(500)
  await a.move(T_REST[a.layout])
  await a.wait(700)
  // 두 창이 같은 자리에서 같은 홈을 보일 때 바꿔 놓는다
  await a.snap({ admin: false, aview: 'refunds', acam: 'list', c1: false, c2: false })
}

export function TourScene({ shots, paused, preview }: SceneProps) {
  const { home, apply, complete, refunds, confirm, done } = shots
  return (
    <Stage<TS>
      width={W.wide.w}
      height={preview ? PREVIEW_H : W.wide.h}
      compact={preview ? undefined : { below: 560, width: W.compact.w, height: W.compact.h }}
      initial={T_POSTER}
      poster={T_POSTER}
      script={paused ? undefined : preview ? tourPreview : tourScript}
      play={preview ? 'once' : 'loop'}
      fill={preview}
      cursor={{ at: T_REST, ripple: true }}
      className={`pss pss--ieum-tour${preview ? ' pss--preview' : ''}`}
    >
      {(s, _rect, layout) => {
        const cams = T_CAMS[layout]
        const number = project(T_NUMBER, cams.complete, layout)
        return (
          <>
            <Window className="pss-window pss-window--customer" data-target="customer" data-behind={s.admin || undefined}>
              <Shots shots={{ home, apply, complete }} view={s.view} cam={cams[s.cam]} spots={T_SPOTS} aim={s.aim} />
            </Window>
            <Window className="pss-window pss-window--admin" data-on={s.admin || undefined}>
              <Shots shots={{ refunds, confirm, done, home }} view={s.aview} cam={cams[s.acam]} spots={T_SPOTS} aim={s.aim} />
            </Window>
            <div className="pss-sat" data-target="sat" data-off={s.satOff || undefined}>
              <States
                value={s.sat}
                align="start"
                states={{
                  // ieum-tour.ts summary(프로젝트 소개. 홈 화면은 팀원이 만들어서 담당 문구를 붙이지 않는다)
                  home: (
                    <span>
                      <p className="pss-sat-title">한 사이트에서 끝내는 여행사 홈페이지</p>
                      <p className="pss-sat-line">상품 예약부터 비회원 <span className="pss-nowrap">조회·입금·환불</span> 처리까지</p>
                    </span>
                  ),
                  // ieum-tour.ts features[0].title, work[0]
                  apply: (
                    <span>
                      <p className="pss-sat-title">예약 금액 계산·신청 검증</p>
                      {layout === 'wide' && <p className="pss-sat-line"><span className="pss-nowrap">연령별 요금·예약금(정액·비율)</span> 규칙을 서버에 구현</p>}
                      <p className="pss-sat-line">화면이 보낸 금액과 다르면 409로 응답</p>
                    </span>
                  ),
                  // ieum-tour.ts features[1].title, work[0], work[2]
                  lookup: (
                    <span>
                      <p className="pss-sat-title">비회원 예약 조회 확인</p>
                      {layout === 'wide' && <p className="pss-sat-line">예약번호와 예약자 휴대폰을 확인해 조회 토큰을 발급</p>}
                      <p className="pss-sat-line">예약번호별 5회 연속 실패 시 10분 차단</p>
                    </span>
                  ),
                  // ieum-tour.ts features[2].title, work[3], outcome
                  refund: (
                    <span>
                      <p className="pss-sat-title">관리자 환불 등록·이체 완료</p>
                      {layout === 'wide' && <p className="pss-sat-check"><Check on={s.c1} size={16} /><span><span className="pss-nowrap">은행명·계좌번호·예금주는</span> 가린 값만 저장</span></p>}
                      <p className="pss-sat-check"><Check on={s.c2} size={16} />대기 중인 환불에만 이체 완료를 기록</p>
                    </span>
                  ),
                }}
              />
            </div>
            {layout === 'wide' && (
              <Connector route="straight" from={{ x: SAT_X, y: number.y + number.height / 2 }} to={{ x: number.x + number.width + 12, y: number.y + number.height / 2 }} show={s.link} dots="end" />
            )}
          </>
        )
      }}
    </Stage>
  )
}

// 위성 카드: 넓은 판에서 창 오른쪽 위 가장자리에 걸친다(왼쪽 476px, 위 72px)
const SAT_X = 476
const SAT_Y = 72
// paused: 스크립트를 빼면 Stage 가 poster(이음은 채팅, 이음여행은 홈, 게이머인은 결과 장면)로 돌아가 멈춘다. 다시 재생하면 처음부터
// preview: 홈 카드 미리보기(ProjectPreview). 카드 스크린샷과 같은 16:10 판(704×440), 좁은 판 없이 한 번 재생 후 끝 장면에서 멈춤
type SceneProps = { shots: Record<string, string>; paused?: boolean; preview?: boolean }
const PREVIEW_H = 440
const gamerinPreview = (a: Act<GS>) => gamerinScript(a, 400)
const ieumPreview = (a: Act<IS>) => ieumScript(a, true)
const tourPreview = (a: Act<TS>) => tourScript(a, true)

export const SCENES: Record<StageSlug, (props: SceneProps) => ReactNode> = { gamerin: GamerinScene, ieum: IeumScene, 'ieum-tour': TourScene }

export interface ProjectStageProps {
  slug: StageSlug
  shots: Record<string, string>
  label: string
}

/**
 * 반복의 첫 장면이 곧 poster 라서 서버 렌더(JS 꺼짐 포함)와 붙은 뒤 첫 프레임이 같다.
 * 움직임 줄이기면 Stage 가 poster 에 멈춘다. 화면 밖에서는 Stage 가 재생을 멈춘다.
 */
export default function ProjectStage({ slug, shots, label }: ProjectStageProps) {
  const Scene = SCENES[slug]
  // 서버 렌더는 넓은 판이라, 좁은 화면은 Stage 가 좁은 판을 고른 다음 프레임에 서서히 보인다(project-stage-scene.css)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  // 버튼은 붙은 뒤에만 그린다(서버 렌더·JS 꺼짐·reduced-motion 에선 누를 게 없다)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)))
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <figure className="pss-host" aria-label={label}>
      <div className="pss-frame" data-ready={ready || undefined}>
        <div className="pss-scene" aria-hidden="true">
          <Scene shots={shots} paused={paused} />
        </div>
        {mounted && !reduced && <PlayToggle playing={!paused} pinned={paused} onToggle={() => setPaused((p) => !p)} />}
      </div>
    </figure>
  )
}
