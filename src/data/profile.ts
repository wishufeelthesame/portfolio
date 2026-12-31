import type { ProfileData } from '../types/profile';

export const profile: ProfileData = {
  name: '서장호',
  englishName: 'Suh Jang Ho',
  handle: 'wishufeelthesame',
  role: 'Java / Spring 백엔드 개발자',
  tagline: '팀 프로젝트로 만든 서비스를 클라우드에 배포하며 동시성·비동기 문제를 풀어 온 백엔드 개발자입니다.',
  email: 'wishufeelthesame@gmail.com',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/wishufeelthesame',
      display: 'github.com/wishufeelthesame',
      external: true,
    },
  ],
  coreStrengths: [
    {
      title: '동시성·데이터 정합성',
      summary: '요청이 겹쳐도 데이터가 어긋나지 않도록 잠금 순서를 맞추고 중복 요청을 걸러 냈습니다. (GamerIN 결제·업로드·로그인, 이음 전자결재·채팅, 이음여행 예약·환불)',
    },
    {
      title: '비동기 처리·장애 격리',
      summary: '오래 걸리는 작업은 요청에서 떼어 내 따로 처리하고, 느린 연결 하나가 채팅방 전체를 막지 않게 했습니다. (GamerIN 업로드·AI 리포트, 이음 채팅)',
    },
    {
      title: '보안·클라우드 배포',
      summary: '프록시와 결제 토큰, 접근 권한에서 생길 수 있는 위험을 줄이고 클라우드 배포를 맡았습니다. (GamerIN 배포·결제, 이음 채팅)',
    },
  ],
  skills: [
    {
      category: '프론트엔드',
      items: [
        { name: 'TypeScript', icon: '/icons/skills/typescript.svg' },
        { name: 'React', icon: '/icons/skills/react.svg' },
        { name: 'Next.js', icon: '/icons/skills/nextjs.svg' },
        { name: 'Tailwind CSS', icon: '/icons/skills/tailwindcss.svg' },
        // skill-icons에 JSP 아이콘 없음, Java 로고를 같이 씀
        { name: 'JSP / JSTL', icon: '/icons/skills/java.svg' },
      ],
    },
    {
      category: '백엔드',
      items: [
        { name: 'Java', icon: '/icons/skills/java.svg' },
        { name: 'Spring Boot', icon: '/icons/skills/spring.svg' },
        // Spring MVC·Spring Security·Spring Data는 Spring 프로젝트라 같은 아이콘을 씀 (skill-icons에 JPA 전용 아이콘 없음)
        { name: 'Spring MVC', icon: '/icons/skills/spring.svg' },
        { name: 'Spring Security', icon: '/icons/skills/spring.svg' },
        { name: 'Spring Data JPA', icon: '/icons/skills/spring.svg' },
        // jwt.io 공식 로고(https://jwt.io/img/pic_logo.svg)를 skill-icons와 같은 타일에 얹음
        { name: 'JWT', icon: '/icons/skills/jwt.svg' },
        { name: 'Flyway', icon: '/icons/skills/flyway.svg' },
        { name: 'MyBatis', icon: '/icons/skills/mybatis.svg' },
        { name: 'JUnit', icon: '/icons/skills/junit5.svg' },
        // Apache 공식 로고(https://www.apache.org/logos/originals/tomcat.svg)를 skill-icons와 같은 타일에 얹음
        { name: 'Tomcat', icon: '/icons/skills/tomcat.svg' },
      ],
    },
    {
      category: '데이터베이스',
      items: [
        { name: 'PostgreSQL', icon: '/icons/skills/postgresql.svg' },
        { name: 'Oracle DB', icon: '/icons/skills/oracle.svg' },
      ],
    },
    {
      category: '인프라',
      items: [
        // skill-icons에 OCI 전용 아이콘 없음, Oracle 로고를 같이 씀
        { name: 'Oracle Cloud (OCI)', icon: '/icons/skills/oracle.svg' },
        { name: 'AWS (EC2)', icon: '/icons/skills/aws.svg' },
        { name: 'Docker', icon: '/icons/skills/docker.svg' },
        { name: 'nginx', icon: '/icons/skills/nginx.svg' },
        // 공식 로고(https://caddyserver.com/resources/images/logo-light.svg)의 아이콘을 skill-icons와 같은 타일에 얹음
        { name: 'Caddy', icon: '/icons/skills/caddy.svg' },
        { name: 'GitHub Actions', icon: '/icons/skills/githubactions.svg' },
        { name: 'Git', icon: '/icons/skills/git.svg' },
      ],
    },
    {
      // 공식 로고 원본 그대로. 출처: public/icons/skills/LICENSE-ai-tools.txt
      category: 'AI 도구',
      items: [
        { name: 'Claude Code', icon: '/icons/skills/claude.svg' },
        { name: 'Codex', icon: '/icons/skills/openai.svg' },
        { name: 'Orca', icon: '/icons/skills/orca.png' },
        { name: 'OpenCode', icon: '/icons/skills/opencode.svg' },
        { name: 'Antigravity', icon: '/icons/skills/antigravity.svg' },
      ],
    },
  ],
  education: [
    {
      institution: '청주대학교',
      program: '인공지능소프트웨어학과 (학사)',
      period: '2027.02 졸업 예정',
      details: [],
    },
    {
      institution: '쌍용교육센터',
      program: '(디지털컨버전스)Java Full-Stack 개발자를 위한 AWS 기반 Docker 컨테이너 구축 양성과정',
      period: '2026',
      details: [],
    },
  ],
  certifications: [
    // 직무 관련도 순: 개발 → 전자·하드웨어 → 문서 작성 → 그래픽 → 기타
    { name: '정보처리기사 필기 합격', date: '2026' },
    { name: 'Gemini Certified University Student', date: '2026' },
    { name: '전자기능사', date: '2020' },
    { name: 'ITQ 아래한글 B등급', date: '2014' },
    { name: 'ITQ 한글파워포인트 B등급', date: '2013' },
    { name: 'GTQ 그래픽기술자격 3급', date: '2014' },
    { name: '1종 대형 운전면허', date: '2023' },
  ],
  awards: [
    {
      name: '청주대 인공지능 캡스톤디자인 경진대회 장려상 (GamerIN)',
      issuer: '청주대학교 인공지능소프트웨어학과',
      date: '2026',
    },
    {
      name: '청주대 제1회 SW중심대학 프로그래밍 경진대회(CJUPC 2026) 본선 장려상',
      issuer: '청주대학교 SW중심대학',
      date: '2026',
    },
    {
      name: '청주대 SW중심대학 SW역량강화 경진대회 본선 우수상',
      issuer: '청주대학교 SW중심대학',
      date: '2026',
    },
  ],
  activities: [
    { name: 'SW봉사단', issuer: '청주대학교 SW중심대학', date: '2025 ~ 2026' },
    { name: '일경험 프로그램', issuer: '주식회사 반디', date: '2025' },
  ],
  footerNote: '읽어 주셔서 감사합니다. 궁금한 점은 메일로 편하게 연락 주세요.',
};
