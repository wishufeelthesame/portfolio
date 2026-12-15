import { useEffect, useRef, useState } from 'react'
import { GamerinScene, IeumScene } from './ProjectStage'
import './project-stage-scene.css'

// 홈 프로젝트 카드 미리보기. 근거: docs/site-motion/home/preview-scenarios.md (A안 확정)
// 카드에 마우스를 올리거나 카드 안 링크에 포커스하는 동안 상세 연출을 처음부터 한 번 재생하고 끝 장면에서 멈춘다.
// 벗어나면 0.3초 페이드로 스크린샷에 돌아가고 장면을 뗀다. 호버가 없는 기기와 reduced-motion 은 아무것도 하지 않는다.
// 연출 스크린샷은 첫 호버 때 내려받고, 다 받은 뒤에 장면을 붙인다(받는 사이 이야기가 지나가지 않게).
export default function ProjectPreview({ slug, shots }: { slug: 'gamerin' | 'ieum'; shots: Record<string, string> }) {
  const host = useRef<HTMLSpanElement>(null)
  const [run, setRun] = useState(0) // 0 이면 장면 없음. 호버마다 새 키로 처음부터
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const card = host.current!.closest('article') ?? host.current!
    let active = false
    let off = 0
    const enter = () => {
      if (active) return
      active = true
      window.clearTimeout(off)
      Promise.all(
        Object.values(shots).map((src) => {
          const img = new Image()
          img.src = src
          return img.decode().catch(() => undefined)
        }),
      ).then(() => {
        if (!active) return
        setRun((r) => r + 1)
        setOn(true)
      })
    }
    const leave = () => {
      if (!active) return
      active = false
      setOn(false)
      off = window.setTimeout(() => setRun(0), 320)
    }
    const focusOut = (e: FocusEvent) => {
      if (!card.contains(e.relatedTarget as Node | null) && !card.matches(':hover')) leave()
    }
    const pointerLeave = () => {
      if (!card.contains(document.activeElement) || !document.activeElement?.matches(':focus-visible')) leave()
    }
    card.addEventListener('pointerenter', enter)
    card.addEventListener('pointerleave', pointerLeave)
    card.addEventListener('focusin', enter)
    card.addEventListener('focusout', focusOut)
    return () => {
      active = false
      window.clearTimeout(off)
      card.removeEventListener('pointerenter', enter)
      card.removeEventListener('pointerleave', pointerLeave)
      card.removeEventListener('focusin', enter)
      card.removeEventListener('focusout', focusOut)
    }
  }, [shots])
  const Scene = slug === 'gamerin' ? GamerinScene : IeumScene
  return (
    <span ref={host} className="pss-preview" aria-hidden="true" data-on={on || undefined} data-ss-wide>
      {run > 0 && <Scene key={run} shots={shots} preview />}
    </span>
  )
}
