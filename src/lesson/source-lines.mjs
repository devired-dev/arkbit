export const transformerSourceLines = (attr, toUrl, root) => {
  const meta = new RegExp(`(?:^|\\s)${attr}="([^":]+):([\\d,]+)"`);
  const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
  const out = { target: '_blank', rel: 'noopener' };
  const origin = (raw) => {
    const m = meta.exec(raw ?? '');
    return m && { file: m[1], lines: m[2].split(',').map(Number) };
  };
  return {
    name: `${attr}-lines`,
    line(node, n) {
      const o = origin(this.options.meta?.__raw);
      if (!o) return;
      const real = o.lines[n - 1];
      node.children.unshift(real
        ? el('a', { class: 'ln', href: toUrl(`${o.file}#L${real}`), 'data-n': real, 'aria-label': `Linha ${real} no código-fonte`, ...out })
        : el('span', { class: 'ln' }));
    },
    root(tree) {
      const o = origin(this.options.meta?.__raw);
      if (!o) return;
      const count = this.lines.length;
      if (o.lines.length !== count) throw new Error(`${o.file}: o trecho tem ${count} linhas, mas ${attr}="" lista ${o.lines.length}`);
      const real = o.lines.filter(Boolean), a = Math.min(...real), b = Math.max(...real);
      const link = el('a', { class: 'code-src', href: toUrl(`${o.file}#L${a}-L${b}`), ...out }, [
        { type: 'text', value: root + o.file }, el('span', {}, [{ type: 'text', value: `${a}-${b}` }]),
      ]);
      tree.children = [el('div', { class: 'code sourced' }, [link, ...tree.children])];
    },
  };
};
