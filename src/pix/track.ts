import type { Track } from '~/lesson/track';
import { PIX_API_COMMIT } from './source.mjs';

export const PIX: Track = {
  name: 'Pix',
  base: '/pix/',
  dir: 'pix',
  slugPrefix: 'pix-',
  title: 'Pix por dentro',
  description: 'Trilha sobre o funcionamento interno do Pix: participantes, chaves e DICT, QR Code, mensagens ISO 20022, liquidação no SPI, idempotência, prazos, API Pix, devoluções, MED, Pix Automático e um glossário.',
  intro: 'O Pix é o sistema de pagamentos instantâneos do Banco Central do Brasil. Nesta trilha, acompanhamos um pagamento desde a busca da chave até a confirmação na tela e vemos quais sistemas participam, o que eles dizem uns aos outros e o que acontece quando algo dá errado. O código do Banco Central não é público. Por isso, a trilha se baseia nos manuais oficiais, no catálogo de mensagens e na especificação da API Pix. Basta já ter programado em alguma linguagem, e o glossário reúne todos os termos.',
  source: 'Baseada nos manuais do Banco Central e na API Pix,',
  commit: `https://github.com/bacen/pix-api/commit/${PIX_API_COMMIT}`,
  parts: [
    { title: 'Visão geral', text: 'O caminho completo de um pagamento e as instituições e sistemas que participam dele.' },
    { title: 'Para quem pagar', text: 'Como uma chave ou um QR Code se transforma nos dados de uma conta, e como o diretório de chaves é protegido e conferido.' },
    { title: 'O dinheiro muda de dono', text: 'As mensagens trocadas entre os bancos e o Banco Central, a transferência em si e o tratamento de falhas e atrasos.' },
    { title: 'Depois do pagamento', text: 'Como uma loja fica sabendo que recebeu, como o dinheiro é devolvido e como funcionam as cobranças recorrentes.' },
    { title: 'Consulta', text: 'Os termos, as siglas e os códigos usados na trilha, para procurar quando precisar.' },
  ],
};
