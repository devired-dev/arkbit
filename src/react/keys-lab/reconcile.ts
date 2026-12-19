export const KEY_CASES = [
  { label: 'E no fim', to: 'ABCDE' },
  { label: 'E no começo', to: 'EABCD' },
  { label: 'A vai para o fim', to: 'BCDA' },
  { label: 'D vai para o começo', to: 'DABC' },
  { label: 'sem o B', to: 'ACD' },
  { label: 'ao contrário', to: 'DCBA' },
];

export interface KeyItem { text: string; state: 'fica' | 'move' | 'novo' | 'texto' }

export function reconcile(from: string, to: string, byIndex: boolean) {
  const old = [...from].map((text, index) => ({ text, index, key: byIndex ? String(index) : text }));
  const left = new Map(old.map((o) => [o.key, o]));
  let last = 0;
  const next = [...to].map((text, i): KeyItem & { node: string } => {
    const found = left.get(byIndex ? String(i) : text);
    if (!found) return { text, state: 'novo', node: `${text} novo` };
    left.delete(found.key);
    if (found.index < last) return { text, state: 'move', node: found.text };
    last = found.index;
    return { text, state: found.text === text ? 'fica' : 'texto', node: found.text };
  });
  const ops = [...left.values()].map((o) => `removeChild(${o.text})`);
  next.forEach((n, i) => {
    if (n.state === 'texto') ops.push(`${n.node}.textContent = '${n.text}'`);
    if (n.state !== 'move' && n.state !== 'novo') return;
    const before = next.slice(i + 1).find((x) => x.state === 'fica' || x.state === 'texto');
    ops.push(before ? `insertBefore(${n.node}, ${before.node})` : `appendChild(${n.node})`);
  });
  return { next, ops };
}
