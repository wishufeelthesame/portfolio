import './play-toggle.css'

// 연출 위를 덮는 일시정지 토글(WCAG 2.2.2). 클릭·탭·Enter·Space 로 토글, aria-pressed = 일시정지됨.
// 기본 표시는 호버·포커스·정지 상태에서 보이고, small 은 작은 표시가 늘 보인다(홈 핵심 역량 칸)
export function PlayToggle({ playing, pinned, small, onToggle }: { playing: boolean; pinned?: boolean; small?: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="ps-toggle" aria-label="애니메이션 일시정지" aria-pressed={!playing} data-pinned={pinned || undefined} data-small={small || undefined} onClick={onToggle}>
      <span className="ps-toggle__badge" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="12" height="12">
          {playing ? <path d="M4.5 3h2.25v10H4.5zM9.25 3h2.25v10H9.25z" fill="currentColor" /> : <path d="M5 2.8v10.4L13 8z" fill="currentColor" />}
        </svg>
      </span>
    </button>
  )
}
