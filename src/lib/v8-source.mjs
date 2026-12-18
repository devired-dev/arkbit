export const V8_COMMIT = '9351623ab979362c65d7ece99c5dfed6fb05e26a';

export const v8Url = (p) =>
  `https://github.com/v8/v8/blob/${V8_COMMIT}/${p.startsWith('../') ? p.slice(3) : 'src/' + p}`;

export const transformerV8Lines = () => {
  const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
  const out = { target: '_blank', rel: 'noopener' };
  const origin = (raw) => {
    const m = /v8="([^":]+):([\d,]+)"/.exec(raw ?? '');
    return m && { file: m[1], lines: m[2].split(',').map(Number) };
  };
  return {
    name: 'v8-lines',
    line(node, n) {
      const o = origin(this.options.meta?.__raw);
      if (!o) return;
      const real = o.lines[n - 1];
      node.children.unshift(real
        ? el('a', { class: 'ln', href: `${v8Url(o.file)}#L${real}`, 'data-n': real, 'aria-label': `Linha ${real} no GitHub`, ...out })
        : el('span', { class: 'ln' }));
    },
    root(root) {
      const o = origin(this.options.meta?.__raw);
      if (!o) return;
      const count = this.lines.length;
      if (o.lines.length !== count) throw new Error(`${o.file}: o trecho tem ${count} linhas, mas v8="" lista ${o.lines.length}`);
      const real = o.lines.filter(Boolean), a = Math.min(...real), b = Math.max(...real);
      const link = el('a', { class: 'code-src', href: `${v8Url(o.file)}#L${a}-L${b}`, ...out }, [
        { type: 'text', value: `src/${o.file}` }, el('span', {}, [{ type: 'text', value: `${a}-${b}` }]),
      ]);
      root.children = [el('div', { class: 'code sourced' }, [link, ...root.children])];
    },
  };
};
