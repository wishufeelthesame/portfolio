// 상세 페이지 구성도·ERD 공용: 노드를 가리키면(호버·포커스·탭) 연결선과 이웃 노드를 강조하고 나머지는 흐린다.
for (const root of document.querySelectorAll<HTMLElement>('[data-ps-graph]')) {
  const nodes = [...root.querySelectorAll<SVGGElement>('[data-node]')];
  const edges = [...root.querySelectorAll<SVGGElement>('[data-to]')];
  const desc = root.querySelector<HTMLElement>('[data-ps-desc]');
  let pinned: string | null = null;

  const show = (id: string | null) => {
    root.toggleAttribute('data-active', id !== null);
    const near = new Set(id === null ? [] : [id]);
    for (const e of edges) {
      const on = id !== null && (e.dataset.to === id || e.dataset.from!.split(' ').includes(id));
      e.classList.toggle('is-on', on);
      if (on) [e.dataset.to!, ...e.dataset.from!.split(' ')].forEach((n) => near.add(n));
    }
    for (const n of nodes) {
      n.classList.toggle('is-on', near.has(n.dataset.node!));
      n.classList.toggle('is-focus', n.dataset.node === id);
    }
    if (desc) desc.textContent = id === null ? desc.dataset.default! : root.querySelector<SVGGElement>(`[data-node="${id}"]`)!.dataset.desc!;
  };

  for (const n of nodes) {
    const id = n.dataset.node!;
    n.addEventListener('pointerenter', (ev) => { if (ev.pointerType === 'mouse') show(id); });
    n.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') show(pinned); });
    n.addEventListener('focus', () => show(id));
    n.addEventListener('blur', () => show(pinned));
    // 터치·클릭: 탭으로 고정, 같은 노드를 다시 탭하면 해제
    n.addEventListener('click', () => { pinned = pinned === id ? null : id; show(pinned); });
    n.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { pinned = null; n.blur(); show(null); }
    });
  }
  document.addEventListener('click', (ev) => {
    if (pinned !== null && !root.contains(ev.target as Node)) { pinned = null; show(null); }
  });
}
