import { transformerSourceLines } from '../lesson/source-lines.mjs';

export const PIX_API_COMMIT = 'ad1361cbef38f7e5d5631cde41ad8a3ca723d690';

const BCB = 'https://www.bcb.gov.br/content/estabilidadefinanceira';
const DOCS = {
  fluxos: ['Manual de Fluxos', `${BCB}/pix/Regulamento_Pix/III_ManualdeFluxosdoProcessodeEfetivacaodoPix.pdf`],
  tempos: ['Manual de Tempos', `${BCB}/pix/Regulamento_Pix/IX_ManualdeTemposdoPix.pdf`],
  dict: ['Manual do DICT', `${BCB}/pix/Regulamento_Pix/X_ManualOperacionaldoDICT.pdf`],
  iniciacao: ['Padrões de Iniciação', `${BCB}/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf`],
  med: ['Guia do MED', `${BCB}/pix/Guia_MED.pdf`],
  automatico: ['Guia do Pix Automático', `${BCB}/pix/automatico/guia_pix_automatico.pdf`],
  icom: ['Manual da ICOM', `${BCB}/cedsfn/Manual%20das%20Interfaces%20de%20Comunica%C3%A7%C3%A3o-1.12.pdf`],
  catalogo: ['Catálogo do SFN', `${BCB}/cedsfn/Catalogos/Catalogo_de_Servicos_do_SFN_Volume_VI_Versao_513.pdf`],
  seguranca: ['Manual de Segurança', `${BCB}/cedsfn/Manual%20de%20Seguran%C3%A7a%20do%20SFN%20-%20Vol.II%20-%20v6.01.pdf`],
  adesao: ['Roteiro de adesão', `${BCB}/sistemapagamentosinstantaneos_docs/Roteiro_para_Participacao_Direta_no_SPI_e_abertura_de_Conta_PI.pdf`],
  forum: ['Fórum Pix, março de 2026', `${BCB}/pix/Forum_Pix_Plenaria/20260326-Forum_Pix.pdf`],
  mensagens: ['Pacote do catálogo (zip)', `${BCB}/cedsfn/Catalogos/spi.5.13.2.zip`],
  'api-dict': ['API do DICT', `${BCB}/pix/API-DICT.html`],
};

const docOf = (p) => {
  const [id, at = ''] = p.split('#');
  if (!Object.hasOwn(DOCS, id)) throw new Error(`${p}: documento do Pix desconhecido`);
  return [...DOCS[id], at];
};

export const pixUrl = (p) => {
  if (p.startsWith('openapi.yaml')) return `https://github.com/bacen/pix-api/blob/${PIX_API_COMMIT}/${p}`;
  const [, href, at] = docOf(p);
  if (!at) return href;
  return /^p\d+$/.test(at) ? `${href}#page=${at.slice(1)}` : `${href}#${at}`;
};

export const pixLabel = (p) => {
  if (p.startsWith('openapi.yaml')) return p.replace('#L', ':').replace('-L', '-').replace('openapi.yaml', 'API Pix');
  const [name, , at] = docOf(p);
  return /^p\d+$/.test(at) ? `${name}, p. ${at.slice(1)}` : name;
};

export const transformerPixLines = () => transformerSourceLines('pix', pixUrl, 'pix-api/');
