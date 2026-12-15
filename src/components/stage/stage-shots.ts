import { getImage } from 'astro:assets'
import gamerinProfile from '../../assets/projects/gamerin/games.jpg'
import gamerinReport from '../../assets/projects/gamerin/report.jpg'
import ieumWrite from '../../assets/projects/ieum/12_approval_write.png'
import ieumInbox from '../../assets/projects/ieum/11_approval_inbox.png'
import ieumDetail from '../../assets/projects/ieum/11b_approval_detail.png'
import ieumChat from '../../assets/projects/ieum/33_chat_room.png'

// ProjectStage 연출에 쓰는 실제 화면 스크린샷. 상세 페이지 맨 위와 홈 카드 미리보기가 같은 파일을 쓴다
const stageSources = {
  gamerin: { profile: gamerinProfile, report: gamerinReport },
  ieum: { write: ieumWrite, inbox: ieumInbox, detail: ieumDetail, chat: ieumChat },
} as const

export type StageSlug = keyof typeof stageSources
export const isStageSlug = (slug: string | undefined): slug is StageSlug => !!slug && slug in stageSources

export async function getStageShots(slug: StageSlug): Promise<Record<string, string>> {
  return Object.fromEntries(
    await Promise.all(Object.entries(stageSources[slug]).map(async ([name, src]) => [name, (await getImage({ src, width: 1440, format: 'webp' })).src])),
  )
}
