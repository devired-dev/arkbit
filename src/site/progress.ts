const KEY = 'arkbit:maglev';
const read = (): Set<string> => { try { return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]')); } catch { return new Set(); } };

export function paint() {
  const done = read();
  document.querySelectorAll<HTMLElement>('[data-lesson]').forEach((li) => {
    const is = done.has(li.dataset.lesson!);
    li.classList.toggle('done', is);
    const label = li.querySelector<HTMLElement>('.done-label');
    if (label) label.hidden = !is;
  });
  document.querySelectorAll<HTMLElement>('[data-done-count]').forEach((el) => {
    const n = document.querySelectorAll('main [data-lesson].done').length;
    el.textContent = n ? `${n} de ${el.dataset.doneCount} lições concluídas` : `${el.dataset.doneCount} lições`;
  });
  const go = document.querySelector<HTMLAnchorElement>('[data-continue]'), left = document.querySelector<HTMLElement>('main [data-lesson]:not(.done)');
  if (go && left && document.querySelector('main [data-lesson].done')) { go.href = left.querySelector('a')!.href; go.textContent = `Continuar: ${left.querySelector('strong')!.firstChild!.textContent}`; }
  const b = document.querySelector<HTMLElement>('[data-toggle-done]');
  if (b) { const is = done.has(b.dataset.toggleDone!); b.setAttribute('aria-pressed', String(is)); b.textContent = is ? 'Concluída' : 'Marcar como concluída'; }
}
export function toggle(slug: string) {
  const done = read();
  done.has(slug) ? done.delete(slug) : done.add(slug);
  try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {}
  paint();
}
