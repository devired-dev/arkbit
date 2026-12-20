export interface Field { id: string; size: string; value: string; name: string; depth: number }
export interface Reading { fields: Field[]; error?: string; crc?: { found: string; expected: string } }

const ROOT: Record<string, string> = {
  '00': 'versão do formato', '01': 'se o código vale uma ou várias vezes', '52': 'categoria do comércio', '53': 'moeda (986 é o real)', '54': 'valor',
  '58': 'país', '59': 'nome do recebedor', '60': 'cidade do recebedor', '62': 'dados adicionais', '63': 'CRC16',
};
const PIX: Record<string, string> = { '00': 'identificador do Pix', '01': 'chave Pix', '02': 'informação adicional', '03': 'facilitador de saque', '25': 'endereço da cobrança' };
const RECURRENCE: Record<string, string> = { '00': 'identificador do Pix', '25': 'endereço da recorrência' };

const between = (id: string, a: number, b: number) => Number(id) >= a && Number(id) <= b;
const group = (id: string) =>
  between(id, 26, 51) ? { name: 'conta de quem recebe', inner: PIX }
    : between(id, 80, 99) ? { name: 'recorrência', inner: RECURRENCE }
      : id === '62' ? { name: ROOT['62'], inner: { '05': 'txid' } as Record<string, string> } : undefined;

function walk(text: string, names: Record<string, string>, depth: number, out: Field[]) {
  let i = 0;
  while (i < text.length) {
    const id = text.slice(i, i + 2), size = text.slice(i + 2, i + 4), len = Number(size);
    if (!/^\d{2}$/.test(id) || !/^\d{2}$/.test(size)) throw new Error(`Esperava um número de campo e um tamanho, mas encontrou “${text.slice(i, i + 4)}”.`);
    const value = text.slice(i + 4, i + 4 + len), inner = depth ? undefined : group(id);
    if (value.length < len) throw new Error(`O campo ${id} diz ter ${len} caracteres, mas o texto acaba antes.`);
    out.push({ id, size, value, name: inner?.name ?? names[id] ?? 'outro campo', depth });
    if (inner) walk(value, inner.inner, depth + 1, out);
    i += 4 + len;
  }
}

export function crc16(text: string) {
  let crc = 0xffff;
  for (const byte of new TextEncoder().encode(text)) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export const sign = (body: string) => `${body}6304${crc16(`${body}6304`)}`;
export const strip = (code: string) => code.replace(/6304.{4}$/, '');

export function read(code: string): Reading {
  const fields: Field[] = [];
  try { walk(code, ROOT, 0, fields); } catch (e) { return { fields, error: (e as Error).message }; }
  const last = fields.at(-1);
  if (last?.id !== '63' || last.depth) return { fields, error: 'Falta o campo 63, com o CRC, no fim do código.' };
  return { fields, crc: { found: last.value.toUpperCase(), expected: crc16(code.slice(0, -last.value.length)) } };
}

export const EXAMPLES: Record<string, string> = {
  estatico: '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***63041D3D',
  valor: sign('00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-42665544000052040000530398654042.505802BR5913Fulano de Tal6008BRASILIA62070503***'),
  dinamico: '00020101021226700014br.gov.bcb.pix2548pix.example.com/8b3da2f39a4140d1a91abd93113bd4415204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***630464E4',
};
