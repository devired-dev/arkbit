import type { StripScene } from '~/diagrams/strip/strip';

export const PIX_STRIPS: Record<string, StripScene> = {
  'px-e2e': {
    label: 'As partes do EndToEndId', unit: 30, slots: 32, scale: 'cada quadrado vale um caractere',
    cells: [{ at: 0, len: 1, t: 'E', k: 'c' }, { at: 1, len: 8, t: '12345678', k: 'a' }, { at: 9, len: 12, t: '202012091221', k: 'b' }, { at: 21, len: 11, t: 'dfghi123456', k: 'a' }],
    frames: [
      { tab: 'letra', shown: 4, hot: [0], marks: [{ at: 0, t: '1 caractere' }], note: 'A letra E é fixa. Uma devolução usa um identificador parecido, o RtrId, que começa com D.' },
      { tab: 'quem criou', shown: 4, hot: [1], marks: [{ at: 1, t: '8 caracteres' }], note: 'O código ISPB da instituição que gerou o identificador. Quando o pagamento começa em um iniciador, vale o começo do CNPJ dele.' },
      { tab: 'quando', shown: 4, hot: [2], marks: [{ at: 9, t: '12 caracteres' }], note: 'Ano, mês, dia, hora e minuto, no horário UTC. O SPI aceita até 12 horas de diferença em relação ao momento em que processa a ordem.' },
      { tab: 'sequência', shown: 4, hot: [3], marks: [{ at: 21, t: '11 caracteres' }], note: 'Letras e números escolhidos por quem gerou o identificador. A combinação não pode se repetir dentro do mesmo minuto.' },
    ],
  },
};
