export const FUNCTIONS = ['preco', 'total', 'main', 'saudacao'];
export const QUERIES: [string, string][] = [['hir_owner', 'código'], ['fn_sig', 'assinatura'], ['typeck_root', 'tipos'], ['optimized_mir', 'MIR']];

const BASE = `fn preco() -> u32 {
    10
}
fn total() -> u32 {
    preco() * 3
}
fn saudacao() -> &'static str {
    "oi"
}
fn main() {
    println!("{} {}", saudacao(), total());
}`;

export interface Change { tab: string; edits: [string, string][]; red: Record<string, string[]>; note: string }

export const CHANGES: Change[] = [
  { tab: 'mudar o valor', edits: [['    10\n', '    11\n']], red: { preco: ['hir_owner', 'optimized_mir'] }, note: 'Só preco mudou. Os tipos dela foram verificados outra vez e deram o mesmo resultado, porque 10 e 11 têm o mesmo tipo. Nada em total precisou ser refeito.' },
  { tab: 'mudar a conta', edits: [['    10\n', '    5 + 5\n']], red: { preco: ['hir_owner', 'typeck_root', 'optimized_mir'] }, note: 'Agora há três expressões em vez de uma, e a tabela de tipos de preco tem mais linhas. A assinatura continua igual, e a mudança não passa daí.' },
  { tab: 'comentário acima', edits: [['fn preco', '// nota\nfn preco']], red: {}, note: 'Tudo desceu uma linha no arquivo, mas nenhuma resposta mudou. As posições são guardadas em relação ao começo de cada função.' },
  { tab: 'comentário dentro', edits: [['    10\n', '    // nota\n    10\n']], red: { preco: ['hir_owner', 'optimized_mir'] }, note: 'O 10 mudou de posição dentro da função, e tanto o código quanto a MIR guardam essa posição. A tabela de tipos não guarda e ficou igual.' },
  { tab: 'mudar o tipo', edits: [['preco() -> u32', 'preco() -> u64'], ['    preco() * 3', '    preco() as u32 * 3']], red: { preco: ['hir_owner', 'fn_sig', 'typeck_root', 'optimized_mir'], total: ['hir_owner', 'typeck_root', 'optimized_mir'] }, note: 'A assinatura de preco mudou, e total precisou de uma conversão para compilar. A assinatura de total é a mesma de antes, e por isso main não foi afetada.' },
  { tab: 'mudar os dois tipos', edits: [['preco() -> u32', 'preco() -> u64'], ['total() -> u32', 'total() -> u64']], red: { preco: ['hir_owner', 'fn_sig', 'typeck_root', 'optimized_mir'], total: ['hir_owner', 'fn_sig', 'typeck_root', 'optimized_mir'], main: ['typeck_root', 'optimized_mir'] }, note: 'Agora a assinatura de total também mudou. O código de main continua o mesmo, mas os tipos e a MIR dela são outros, porque ela chama total. A função saudacao ficou de fora.' },
];

export interface CodeLine { text: string; changed: boolean }

export function source(change: Change): CodeLine[] {
  const old = BASE.split('\n');
  return change.edits.reduce((s, [from, to]) => s.replace(from, to), BASE).split('\n').map((text) => ({ text, changed: !old.includes(text) }));
}
