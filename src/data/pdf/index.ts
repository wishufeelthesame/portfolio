import { gamerinPdf } from './gamerin';
import { ieumPdf } from './ieum';
import { ieumTourPdf } from './ieum-tour';

// PDF 수록 순서 = PART 번호
export const pdfProjects = [gamerinPdf, ieumPdf, ieumTourPdf];

// PDF 맺음 쪽: 세 프로젝트의 aiUsage.lesson을 시간 순으로 합친 글(사용자 문장 유지, 겹치는 말만 덜어냄).
// 웹 상세는 프로젝트별 aiUsage.lesson을 그대로 쓴다
export const pdfAiLesson = {
  title: 'AI를 쓰며 배운 점',
  body: [
    'GamerIN 초기에는 브라우저에서 ChatGPT와 대화하며 AI를 궁금한 것을 묻는 보조 도구 정도로 썼습니다. Codex와 Claude Code를 쓰면서부터는 AI가 코드를 직접 읽고 고치는 에이전틱 코딩으로 넘어갔습니다. 지침과 프롬프트를 계속 고쳐 가며 토큰을 아끼면서도 더 나은 결과를 얻는 방법을 찾았고, 이제는 저만의 방식이 어느 정도 자리 잡았습니다.',
    '이음에서는 채팅 서버의 입장 검사와 메시지 저장을 직접 코딩해 보기로 했습니다. STOMP, `WebSocketHandler`, `@ServerEndpoint` 중 무엇을 쓸지부터 고민했고, 공부했던 `@ServerEndpoint`로 정했습니다. 시간은 더 걸렸지만, 배운 내용을 다시 찾아보며 하나씩 완성하는 재미가 있었습니다. AI를 쓰면 훨씬 빠르다는 것도 분명히 느꼈습니다. 그래도 직접 구현해 본 경험은 AI가 쓴 코드를 검토할 때 기준이 되고 있습니다.',
    '이음여행에서는 캡스톤 초기와 비교하면 AI를 훨씬 많이 활용하게 됐고, AI의 제안을 고칠 일도 눈에 띄게 줄었습니다. 그래도 무엇을 어떻게 만들지는 제가 정했습니다. 팀 초안에는 비회원 조회 토큰을 DB 표에 저장하게 되어 있었지만, 저는 서버 메모리를 골랐습니다. 30분이면 만료되는 키라 DB에 남길 필요가 없고, 서버가 재시작돼 사라져도 고객이 다시 조회하면 되기 때문입니다. 구현을 AI에 맡길수록, 무엇을 왜 그렇게 만드는지는 제가 판단해야 한다고 느꼈습니다.',
    '지금도 여러 MCP와 스킬, 플러그인을 찾아 써 보며 AI 활용 능력을 넓혀 가고 있습니다.',
  ],
};
