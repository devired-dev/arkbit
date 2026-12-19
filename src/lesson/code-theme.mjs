export const theme = {
  name: 'arkbit', type: 'dark',
  colors: { 'editor.background': '#060b16', 'editor.foreground': '#eef2fa' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#9aabd0' } },
    { scope: ['keyword', 'storage', 'keyword.operator.new'], settings: { foreground: '#7db0ff' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#aebddd' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'], settings: { foreground: '#a9ccff' } },
    { scope: ['string', 'constant.numeric', 'constant.language'], settings: { foreground: '#c99bff' } },
  ],
};

export const ir = {
  name: 'ir', scopeName: 'source.ark-ir',
  patterns: [
    { name: 'comment.line', match: '//.*$' },
    { name: 'comment.line', match: '(?<=\\s{2});.*$' },
    { name: 'string.quoted', match: '"[^"]*"' },
    { name: 'keyword.control', match: '\\b(const|let|function|return|if|else)\\b' },
    { name: 'entity.name.function', match: '\\b[A-Z][A-Za-z0-9]+\\b' },
    { name: 'constant.numeric', match: '\\b\\d+(\\.\\d+)?\\b' },
  ],
};

export const tree = {
  name: 'tree', scopeName: 'source.ark-tree',
  patterns: [
    { name: 'comment.line', match: '//.*$' },
    { name: 'comment.line', match: '(?<=[\\w)?])\\s{2,}\\S.*$' },
    { name: 'punctuation', match: '[├│└─→]+' },
    { name: 'entity.name.function', match: '\\b[A-Z][A-Za-z0-9]+\\b' },
  ],
};
