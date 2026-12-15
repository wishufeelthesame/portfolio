const flow = document.querySelector<HTMLElement>('[data-hero-flow]');
const hero = flow?.closest<HTMLElement>('#profile') ?? flow?.parentElement ?? null;

if (flow && hero) {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktopMq = matchMedia('(min-width: 768px)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  let inView = true;

  const updateState = () => {
    const active = !reduceMotion.matches && desktopMq.matches && !document.hidden && inView;
    flow.dataset.flowActive = active ? 'true' : 'false';
    if (!active) clearNear();
  };

  // 데스크톱 SVG 경로 세그먼트 파싱 (pointermove 시 DOM 읽기 0회)
  type Seg = [number, number, number, number];
  const paths = Array.from(flow.querySelectorAll<SVGPathElement>('[data-flow-path]'));
  const pathSegs: { el: SVGPathElement; segs: Seg[] }[] = paths.map((el) => {
    const nums = (el.dataset.pts ?? '').split(/[,\s]+/).map(Number);
    const segs: Seg[] = [];
    for (let i = 0; i + 3 < nums.length; i += 2) {
      segs.push([nums[i], nums[i + 1], nums[i + 2], nums[i + 3]]);
    }
    return { el, segs };
  });

  let nearEl: SVGPathElement | null = null;
  const clearNear = () => {
    if (!nearEl) return;
    nearEl.removeAttribute('data-near');
    nearEl = null;
  };

  // 화면 밖이면 애니메이션 정지
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        updateState();
      },
      { threshold: 0 },
    );
    io.observe(hero);
  }

  document.addEventListener('visibilitychange', updateState);
  reduceMotion.addEventListener('change', updateState);
  desktopMq.addEventListener('change', updateState);
  addEventListener('beforeprint', () => {
    flow.dataset.flowActive = 'false';
    clearNear();
  });

  // 포인터 근접 시 가장 가까운 선만 은은하게 강조 (fine pointer + desktop + non-reduced-motion)
  const VW = 1600;
  const VH = 900;
  let rect: DOMRect | null = null;
  let px = 0;
  let py = 0;
  let rafId = 0;

  const distToSeg = (x: number, y: number, [x1, y1, x2, y2]: Seg) => {
    if (x1 === x2) {
      const cy = Math.max(Math.min(y1, y2), Math.min(y, Math.max(y1, y2)));
      return Math.hypot(x - x1, y - cy);
    }
    const cx = Math.max(Math.min(x1, x2), Math.min(x, Math.max(x1, x2)));
    return Math.hypot(x - cx, y - y1);
  };

  const evaluatePointer = () => {
    rafId = 0;
    if (!rect || rect.width === 0 || rect.height === 0) return;
    if (flow.dataset.flowActive !== 'true' || !finePointer.matches) return clearNear();

    // preserveAspectRatio="xMidYMid slice" 역변환
    const scale = Math.max(rect.width / VW, rect.height / VH);
    const ox = (rect.width - VW * scale) / 2;
    const oy = (rect.height - VH * scale) / 2;
    const vx = (px - rect.left - ox) / scale;
    const vy = (py - rect.top - oy) / scale;

    let best: SVGPathElement | null = null;
    let bestDist = 85;
    for (const item of pathSegs) {
      for (const seg of item.segs) {
        const d = distToSeg(vx, vy, seg);
        if (d < bestDist) {
          bestDist = d;
          best = item.el;
        }
      }
    }

    if (best !== nearEl) {
      nearEl?.removeAttribute('data-near');
      nearEl = best;
      nearEl?.setAttribute('data-near', 'true');
    }
  };

  const refreshRect = () => {
    rect = hero.getBoundingClientRect();
  };

  if (finePointer.matches) {
    hero.addEventListener('pointerenter', refreshRect, { passive: true });
    hero.addEventListener(
      'pointermove',
      (e) => {
        if (!finePointer.matches || flow.dataset.flowActive !== 'true') return;
        if (!rect) refreshRect();
        px = e.clientX;
        py = e.clientY;
        if (!rafId) rafId = requestAnimationFrame(evaluatePointer);
      },
      { passive: true },
    );
    hero.addEventListener(
      'pointerleave',
      () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        rect = null;
        clearNear();
      },
      { passive: true },
    );
    addEventListener(
      'resize',
      () => {
        rect = null;
      },
      { passive: true },
    );
  }

  updateState();
}
