const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const isPrint = matchMedia('print');

const revealAll = (els: HTMLElement[]) => {
  for (const el of els) el.dataset.revealState = 'visible';
};

// 1. 공용 스크롤 등장 (data-reveal)
const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
if (reveals.length) {
  if (reduceMotion.matches || isPrint.matches || !('IntersectionObserver' in window)) {
    root.classList.remove('motion-ok');
    revealAll(reveals);
  } else {
    root.classList.add('motion-ok');
    const vh = innerHeight || root.clientHeight;
    // 레이아웃 쓰래싱 방지를 위해 읽기 후 쓰기 일괄 처리
    const tops = reveals.map((el) => el.getBoundingClientRect().top);
    const pending: HTMLElement[] = [];

    reveals.forEach((el, i) => {
      if (tops[i] < vh * 0.96) {
        el.dataset.revealState = 'visible';
      } else {
        el.dataset.revealState = 'pending';
        pending.push(el);
      }
    });

    const io = pending.length
      ? new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              (e.target as HTMLElement).dataset.revealState = 'visible';
              io?.unobserve(e.target);
            }
          },
          { threshold: 0.01, rootMargin: '0px 0px -4% 0px' },
        )
      : null;

    pending.forEach((el) => io?.observe(el));

    reduceMotion.addEventListener('change', (e) => {
      if (!e.matches) return;
      io?.disconnect();
      root.classList.remove('motion-ok');
      revealAll(reveals);
    });
    addEventListener('beforeprint', () => {
      io?.disconnect();
      revealAll(reveals);
    });
  }
}

// 2. 홈 상단 바 섹터 진행 표시 (scrollspy)
const navItems = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-nav]'))
  .map((link) => {
    const id = link.hash.slice(1);
    const section = id ? document.getElementById(id) : null;
    return section ? { id, link, section } : null;
  })
  .filter((x): x is { id: string; link: HTMLAnchorElement; section: HTMLElement } => x !== null);

if (navItems.length) {
  let activeId = '';
  let scheduled = false;

  const setActive = (id: string) => {
    if (!id || id === activeId) return;
    activeId = id;
    for (const item of navItems) {
      if (item.id === id) item.link.setAttribute('aria-current', 'true');
      else item.link.removeAttribute('aria-current');
    }
  };

  const sync = () => {
    scheduled = false;
    const vh = innerHeight || root.clientHeight;
    if (scrollY <= 8) return setActive(navItems[0].id);
    if (scrollY + vh >= root.scrollHeight - 8) return setActive(navItems[navItems.length - 1].id);

    const focusY = vh * 0.35;
    let next = navItems[0].id;
    for (const item of navItems) {
      if (item.section.getBoundingClientRect().top <= focusY) next = item.id;
      else break;
    }
    setActive(next);
  };

  const onScroll = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(sync);
  };

  sync();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  addEventListener('hashchange', onScroll);
}
