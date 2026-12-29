import { getImage } from 'astro:assets'
import gamerinProfile from '../../assets/projects/gamerin/games.jpg'
import gamerinReport from '../../assets/projects/gamerin/report.jpg'
import ieumWrite from '../../assets/projects/ieum/12_approval_write.png'
import ieumInbox from '../../assets/projects/ieum/11_approval_inbox.png'
import ieumDetail from '../../assets/projects/ieum/11b_approval_detail.png'
import ieumChat from '../../assets/projects/ieum/33_chat_room.png'
import tourHome from '../../assets/projects/ieum-tour/home.png'
import tourApply from '../../assets/projects/ieum-tour/stage-apply.png'
import tourComplete from '../../assets/projects/ieum-tour/stage-complete.png'
import tourRefunds from '../../assets/projects/ieum-tour/stage-refunds.png'
import tourConfirm from '../../assets/projects/ieum-tour/stage-refund-confirm.png'
import tourDone from '../../assets/projects/ieum-tour/stage-refund-done.png'

// ProjectStage 연출에 쓰는 실제 화면 스크린샷. 상세 페이지 맨 위와 홈 카드 미리보기가 같은 파일을 쓴다
const stageSources = {
  gamerin: { profile: gamerinProfile, report: gamerinReport },
  ieum: { write: ieumWrite, inbox: ieumInbox, detail: ieumDetail, chat: ieumChat },
  // 팀 저장소의 목 서버를 1440×900으로 띄워 찍은 화면. 이름·전화·계좌는 모두 예시 값
  'ieum-tour': { home: tourHome, apply: tourApply, complete: tourComplete, refunds: tourRefunds, confirm: tourConfirm, done: tourDone },
} as const

export type StageSlug = keyof typeof stageSources
export const isStageSlug = (slug: string | undefined): slug is StageSlug => !!slug && slug in stageSources

export async function getStageShots(slug: StageSlug): Promise<Record<string, string>> {
  return Object.fromEntries(
    await Promise.all(Object.entries(stageSources[slug]).map(async ([name, src]) => [name, (await getImage({ src, width: 1440, format: 'webp' })).src])),
  )
}
