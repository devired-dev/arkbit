import type { EdgeSpec, GraphSpec, NodeSpec } from '~/diagrams/graph';
import type { TimelineScene } from '~/diagrams/timeline';

const row = (y: number, w: number, gap: number, items: [string, string, string?, string?][]): NodeSpec[] =>
  items.map(([id, t, s, k], i) => ({ id, t, s, k, w, y, x: 10 + i * (w + gap) }));
const chain = (...ids: string[]): EdgeSpec[] => ids.slice(1).map((id, i) => [ids[i], id, { side: 'right' }]);

export const ANDROID_DIAGRAMS: Record<string, GraphSpec | TimelineScene> = {
  'a-caminho': { w: 960, h: 320, nodes: [
    { id: 'l', x: 10, y: 10, w: 230, t: 'launcher', s: 'recebe o toque no ícone' },
    { id: 's', x: 365, y: 10, w: 230, t: 'system_server', s: 'escolhe a tela', k: 'hot' },
    { id: 'z', x: 720, y: 10, w: 230, t: 'Zygote', s: 'cria uma cópia de si', k: 'ctl' },
    { id: 'a', x: 720, y: 135, w: 230, t: 'o aplicativo', s: 'roda o seu onCreate', k: 'ok' },
    { id: 'f', x: 365, y: 135, w: 230, t: 'SurfaceFlinger', s: 'junta as janelas' },
    { id: 't', x: 10, y: 135, w: 230, t: 'tela', s: 'mostra o resultado', k: 'const' },
    { id: 'k', x: 10, y: 250, w: 940, t: 'kernel do Linux', s: 'cria os processos, divide a memória e leva as mensagens', k: 'dim' },
  ], edges: [['l', 's', { side: 'right', label: 'abra' }], ['s', 'z', { side: 'right', label: 'crie' }], ['z', 'a', { label: 'fork', lx: 34, ly: 6 }], ['a', 'f', { side: 'west', label: 'pixels' }], ['f', 't', { side: 'west' }]], flow: [0, 1, 2, 3, 4] },

  'a-recurso': { w: 960, h: 200, nodes: [
    { id: 'n', x: 330, y: 10, w: 300, t: '0x7f030001', s: 'o número no código', k: 'hot' },
    { id: 'p', x: 10, y: 130, w: 260, t: '7f', s: 'pacote: o aplicativo' },
    { id: 't', x: 350, y: 130, w: 260, t: '03', s: 'tipo: string' },
    { id: 'e', x: 690, y: 130, w: 260, t: '0001', s: 'entrada: toques', k: 'ok' },
  ], edges: [['n', 'p', { ox: -80 }], ['n', 't'], ['n', 'e', { ox: 80 }]], flow: [0, 1, 2] },

  'a-instalacao': { w: 960, h: 200, nodes: [
    ...row(20, 164, 30, [
      ['p', 'preparar', 'manifesto e chave'],
      ['e', 'examinar', 'descrição do pacote'],
      ['c', 'conciliar', 'compara com o atual', 'ctl'],
      ['d', 'compilar', 'opcional', 'const'],
      ['f', 'confirmar', 'troca a versão', 'ok'],
    ]),
    { id: 'x', x: 204, y: 135, w: 164, t: 'descarta', s: 'nada mudou', k: 'bad' },
  ], edges: [...chain('p', 'e', 'c', 'd', 'f'), ['p', 'x', { cls: 'ctrl', ix: -50 }], ['e', 'x', { cls: 'ctrl' }], ['c', 'x', { cls: 'ctrl', ix: 50 }]], flow: [0, 1, 2, 3] },

  'a-boot': { end: 30, tracks: [
    { name: 'kernel', bars: [{ from: 0, to: 4, t: 'kernel', k: 'dim' }] },
    { name: 'init', bars: [{ from: 4, to: 7, t: 'monta' }, { from: 7.2, to: 10, t: 'regras', k: 'ctl' }, { from: 10.2, to: 30, t: 'segunda fase', s: 'lê os .rc e espera eventos', k: 'hot' }] },
    { name: 'zygote', bars: [{ from: 14, to: 19, t: 'preparo' }, { from: 19.2, to: 30, t: 'espera pedidos', k: 'dim' }] },
    { name: 'system_server', bars: [{ from: 19.4, to: 25.5, t: 'serviços', k: 'ctl' }, { from: 25.7, to: 30, t: 'pronto', k: 'ok' }] },
    { name: 'launcher', bars: [{ from: 26, to: 30, t: 'ícones', k: 'ok' }] },
  ] },

  'a-copia': { w: 960, h: 330, nodes: [
    { id: 'p', x: 10, y: 10, w: 270, t: 'Parcel', s: 'na memória do aplicativo' },
    { id: 'k', x: 10, y: 135, w: 270, t: 'driver do Binder', s: 'no kernel', k: 'ctl' },
    { id: 'm', x: 345, y: 135, w: 270, t: 'páginas físicas', s: 'uma cópia dos dados', k: 'hot' },
    { id: 's', x: 680, y: 135, w: 270, t: 'faixa de recepção', s: 'no processo do serviço', k: 'ok' },
    { id: 'r', x: 680, y: 260, w: 270, t: 'onTransact', s: 'lê sem copiar de novo' },
  ], edges: [['p', 'k', { label: 'copia', lx: 42, ly: 8 }], ['k', 'm', { side: 'right' }], ['m', 's', { side: 'right' }], ['s', 'r']], flow: [0, 1, 2, 3] },

  'a-aidl': { w: 960, h: 310, nodes: [
    { id: 'c', x: 10, y: 10, w: 270, t: 'contador.soma(5)', s: 'o seu código' },
    { id: 'p', x: 10, y: 125, w: 270, t: 'Proxy', s: 'escreve 5 no Parcel', k: 'hot' },
    { id: 'b', x: 345, y: 125, w: 270, t: 'Binder', s: 'leva os bytes', k: 'ctl' },
    { id: 's', x: 680, y: 125, w: 270, t: 'Stub', s: 'lê 5 do Parcel', k: 'hot' },
    { id: 'i', x: 680, y: 240, w: 270, t: 'soma(int quanto)', s: 'a sua implementação', k: 'ok' },
  ], edges: [['c', 'p'], ['p', 'b', { side: 'right' }], ['b', 's', { side: 'right' }], ['s', 'i']], flow: [0, 1, 2, 3] },

  'a-processos': { w: 960, h: 300, nodes: [
    { id: 'l', x: 10, y: 20, w: 210, t: 'launcher', s: 'startActivity' },
    { id: 's', x: 370, y: 20, w: 240, t: 'system_server', s: 'resolve e confere', k: 'hot' },
    { id: 'z', x: 750, y: 20, w: 200, t: 'Zygote', s: 'fork', k: 'ctl' },
    { id: 'm', x: 750, y: 220, w: 200, t: 'ActivityThread', s: 'o processo novo' },
    { id: 'b', x: 370, y: 220, w: 240, t: 'attachApplication', s: 'o primeiro contato', k: 'const' },
    { id: 'o', x: 10, y: 220, w: 210, t: 'onCreate', s: 'a sua tela', k: 'ok' },
  ], edges: [['l', 's', { side: 'right', label: 'Binder' }], ['s', 'z', { side: 'right', label: 'socket' }], ['z', 'm'], ['m', 'b', { side: 'west', label: 'Binder' }], ['b', 'o', { side: 'west', label: 'dados' }]], flow: [0, 1, 2, 3, 4] },

  'a-anr': { end: 12, hold: { from: 2, to: 7, t: 'o prazo de 5 segundos' }, tracks: [
    { name: 'sistema', bars: [{ from: 1, to: 2, t: 'envia', k: 'ctl' }, { from: 2.1, to: 7, t: 'espera a resposta', k: 'dim' }, { from: 7.1, to: 12, t: 'registra o ANR', k: 'bad' }] },
    { name: 'toque', bars: [{ from: 2.1, to: 9, t: 'parado na fila', k: 'dim' }, { from: 9.1, to: 10.6, t: 'tratado', k: 'ok' }] },
    { name: 'principal', bars: [{ from: 0, to: 9, t: 'um cálculo longo', k: 'hot' }, { from: 9.1, to: 10.6, t: 'toque', k: 'ok' }] },
  ] },

  'a-jit': { w: 960, h: 170, nodes: row(20, 206, 38, [
    ['n', 'nterp', 'o interpretador'],
    ['f', 'fast', 'só gera código, depressa', 'const'],
    ['b', 'baseline', 'conta e anota tipos', 'ctl'],
    ['o', 'optimizing', 'código final', 'ok'],
  ]), edges: [...chain('n', 'f', 'b', 'o'), ['n', 'b', { side: 'back', dy: 70, label: 'sem a etapa fast' }]], flow: [0, 1, 2], back: [3] },

  'a-perfil': { w: 960, h: 220, nodes: [
    ...row(20, 212, 30, [
      ['a', 'uso', 'o ART conta as chamadas'],
      ['b', 'perfil', 'lista das usadas', 'ctl'],
      ['c', 'dex2oat', 'à noite, na tomada', 'hot'],
      ['d', 'código pronto', 'gravado no disco', 'ok'],
    ]),
  ], edges: [...chain('a', 'b', 'c', 'd'), ['d', 'a', { side: 'back', dy: 90, label: 'na próxima abertura' }]], flow: [0, 1, 2], back: [3] },

  'a-toque': { w: 960, h: 310, nodes: [
    { id: 'k', x: 10, y: 20, w: 200, t: '/dev/input', s: 'o painel, pelo kernel', k: 'const' },
    { id: 'r', x: 260, y: 20, w: 200, t: 'InputReader', s: 'monta o evento' },
    { id: 'd', x: 510, y: 20, w: 200, t: 'InputDispatcher', s: 'escolhe a janela', k: 'hot' },
    { id: 'j', x: 760, y: 20, w: 190, t: 'janela', s: 'thread principal', k: 'ctl' },
    { id: 'g', x: 760, y: 140, w: 190, t: 'ViewGroup', s: 'pode interceptar' },
    { id: 'b', x: 760, y: 245, w: 190, t: 'botão', s: 'onTouchEvent', k: 'ok' },
  ], edges: [...chain('k', 'r', 'd', 'j'), ['j', 'g'], ['g', 'b'], ['j', 'd', { side: 'back', dy: 52, label: 'resposta', lx: -10 }]], flow: [0, 1, 2, 3, 4], back: [5] },

  'a-quadro': { end: 50, ticks: 10, tracks: [
    { name: 'aplicativo', bars: [{ from: 0, to: 2, k: 'ctl' }, { from: 2.2, to: 5, k: 'ok' }, { from: 5.2, to: 12, t: 'percurso', k: 'hot' }] },
    { name: 'RenderThread', bars: [{ from: 10.5, to: 16, t: 'desenha', k: 'ctl' }] },
    { name: 'SurfaceFlinger', bars: [{ from: 16.7, to: 25, t: 'junta', s: 'as janelas' }] },
    { name: 'tela', bars: [{ from: 0, to: 33.2, t: 'a imagem anterior', k: 'dim' }, { from: 33.4, to: 50, t: 'a nova', k: 'ok' }] },
  ] },

  'a-arvore': { w: 960, h: 340, nodes: [
    { id: 'r', x: 375, y: 10, w: 210, t: 'raiz', s: 'começa aqui' },
    { id: 'l', x: 375, y: 130, w: 210, t: 'LinearLayout', s: 'pergunta aos filhos', k: 'ctl' },
    { id: 't', x: 130, y: 250, w: 210, t: 'TextView', s: 'pede 300 x 60' },
    { id: 'b', x: 620, y: 250, w: 210, t: 'Button', s: 'pede 200 x 96', k: 'ok' },
    { id: '1', x: 10, y: 10, w: 250, t: '1  medir', s: 'os filhos respondem', k: 'hot' },
    { id: '2', x: 10, y: 80, w: 250, t: '2  posicionar', s: 'o pai decide', k: 'hot' },
    { id: '3', x: 700, y: 10, w: 250, t: '3  desenhar', s: 'cada um grava comandos', k: 'hot' },
  ], edges: [['r', 'l'], ['l', 't', { ox: -50 }], ['l', 'b', { ox: 50 }]], flow: [0, 1, 2] },

  'a-render': { end: 33.4, ticks: 10, tracks: [
    { name: 'principal', bars: [{ from: 0, to: 7, t: 'quadro 1', k: 'hot' }, { from: 7.2, to: 9, k: 'dim' }, { from: 16.7, to: 24, t: 'quadro 2', k: 'hot' }, { from: 24.2, to: 26, k: 'dim' }] },
    { name: 'RenderThread', bars: [{ from: 7.2, to: 9, k: 'ctl' }, { from: 9.2, to: 15, t: 'desenha 1', k: 'ctl' }, { from: 24.2, to: 26, k: 'ctl' }, { from: 26.2, to: 32, t: 'desenha 2', k: 'ctl' }] },
    { name: 'GPU', bars: [{ from: 11, to: 20, t: 'pixels 1' }, { from: 28, to: 33.4, t: '2' }] },
  ] },

  'a-buffers': { end: 12, tracks: [
    { name: 'buffer A', bars: [{ from: 0, to: 2.9, t: 'na tela', k: 'ok' }, { from: 3, to: 5.9, t: 'livre', k: 'dim' }, { from: 6, to: 8.9, t: 'desenhando', k: 'hot' }, { from: 9, to: 12, t: 'pronto', k: 'ctl' }] },
    { name: 'buffer B', bars: [{ from: 0, to: 2.9, t: 'pronto', k: 'ctl' }, { from: 3, to: 5.9, t: 'na tela', k: 'ok' }, { from: 6, to: 8.9, t: 'livre', k: 'dim' }, { from: 9, to: 12, t: 'desenhando', k: 'hot' }] },
    { name: 'buffer C', bars: [{ from: 0, to: 2.9, t: 'desenhando', k: 'hot' }, { from: 3, to: 5.9, t: 'pronto', k: 'ctl' }, { from: 6, to: 8.9, t: 'na tela', k: 'ok' }, { from: 9, to: 12, t: 'livre', k: 'dim' }] },
  ] },

  'a-slots': { w: 960, h: 340, nodes: [
    { id: 'c', x: 10, y: 10, w: 270, t: 'Contador', s: 'grupo que pode recomeçar', k: 'hot' },
    { id: 'r', x: 345, y: 10, w: 270, t: 'remember', s: 'guarda o estado total' },
    { id: 'v', x: 680, y: 10, w: 270, t: '0', s: 'o valor do estado', k: 'ok' },
    { id: 'b', x: 345, y: 110, w: 270, t: 'Button', s: 'guarda o onClick' },
    { id: 't', x: 345, y: 250, w: 270, t: 'Text', s: 'lê total', k: 'ctl' },
    { id: 's', x: 680, y: 250, w: 270, t: '"Total: 0"', s: 'o último argumento', k: 'const' },
  ], edges: [['c', 'r', { side: 'right' }], ['r', 'v', { side: 'right' }], ['c', 'b', { side: 'right' }], ['b', 't'], ['t', 's', { side: 'right' }]], flow: [0, 1, 2, 3, 4] },

  'a-camadas': { w: 960, h: 220, nodes: [
    ...row(20, 164, 30, [
      ['a', 'aplicativo', 'UID 10123'],
      ['s', 'SELinux', 'o domínio permite?', 'check'],
      ['p', 'permissão', 'o UID tem CAMERA?', 'check'],
      ['c', 'cameraserver', 'outro processo', 'ctl'],
      ['d', 'câmera', 'o dispositivo', 'ok'],
    ]),
    { id: 'n', x: 10, y: 150, w: 358, t: 'abrir /dev direto', s: 'recusado pelo kernel', k: 'bad' },
  ], edges: [...chain('a', 's', 'p', 'c', 'd'), ['a', 'n', { cls: 'ctrl', ix: -97 }]], flow: [0, 1, 2, 3] },

  'a-hal': { w: 960, h: 330, nodes: [
    { id: 'a', x: 10, y: 10, w: 270, t: 'aplicativo', s: 'vibrator.vibrate(...)' },
    { id: 's', x: 345, y: 10, w: 270, t: 'system_server', s: 'confere e combina os pedidos', k: 'hot' },
    { id: 'i', x: 345, y: 135, w: 270, t: 'IVibrator', s: 'a interface, versões 1 a 4', k: 'const' },
    { id: 'h', x: 345, y: 260, w: 270, t: 'HAL do fabricante', s: 'na partição /vendor', k: 'ctl' },
    { id: 'm', x: 680, y: 260, w: 270, t: 'motor', s: 'pelo driver do kernel', k: 'ok' },
    { id: 'y', x: 680, y: 10, w: 270, t: 'partição /system', s: 'atualizada pelo Android', k: 'dim' },
  ], edges: [['a', 's', { side: 'right' }], ['s', 'i'], ['i', 'h'], ['h', 'm', { side: 'right' }]], flow: [0, 1, 2, 3] },

  'a-doze': { end: 60, tracks: [
    { name: 'tela', bars: [{ from: 0, to: 5, t: 'acesa', k: 'ok' }] },
    { name: 'aplicativos', bars: [{ from: 0, to: 10, t: 'livres', k: 'hot' }, { from: 18, to: 20, k: 'hot' }, { from: 34, to: 36, k: 'hot' }, { from: 57, to: 59, k: 'hot' }] },
    { name: 'sistema', bars: [{ from: 10.3, to: 17.7, t: 'Doze', k: 'dim' }, { from: 20.3, to: 33.7, t: 'Doze, mais longo', k: 'dim' }, { from: 36.3, to: 56.7, t: 'Doze, mais longo ainda', k: 'dim' }] },
  ] },
};
