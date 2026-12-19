import type { StripScene } from '~/diagrams/strip/strip';

export const ANDROID_STRIPS: Record<string, StripScene> = {
  'a-apk': {
    label: 'As partes do APK', unit: 28, slots: 34, scale: 'cada quadrado vale 256 bytes',
    cells: [{ at: 0, len: 16, t: 'arquivos', k: 'a' }, { at: 16, len: 16, t: 'assinaturas', k: 'b' }, { at: 32, len: 1.1, t: '', k: 'c' }, { at: 33.1, len: 0.9, t: '', k: 'a' }],
    frames: [
      { tab: 'arquivos', shown: 4, hot: [0], marks: [{ at: 0, t: 'byte 0' }, { at: 16, t: '4.096' }], note: 'Os arquivos do zip: o manifesto, o código e os recursos. Um programa de zip comum enxerga só esta parte e o índice.' },
      { tab: 'assinatura', shown: 4, hot: [1], marks: [{ at: 16, t: '4.096' }, { at: 32, t: '8.192' }], note: 'O bloco de assinatura. Ele não aparece no índice, e por isso os programas de zip passam por cima dele.' },
      { tab: 'índice', shown: 4, hot: [2], marks: [{ at: 32, t: '8.192' }], note: 'O índice do zip, com o nome e a posição de cada arquivo. São 271 bytes.' },
      { tab: 'fim', shown: 4, hot: [3], marks: [{ at: 33.1, t: '8.463' }], note: 'Os últimos 22 bytes dizem onde o índice começa. A leitura do arquivo começa por aqui.' },
    ],
  },
  'a-dex': {
    label: 'As seções do classes.dex', unit: 20, slots: 48, scale: 'cada quadrado vale 64 bytes',
    cells: [
      { at: 0, len: 1.75, t: '', k: 'c' }, { at: 1.75, len: 3.69, t: '', k: 'a' }, { at: 5.44, len: 1.37, t: '', k: 'b' }, { at: 6.81, len: 2.63, t: '', k: 'a' },
      { at: 9.44, len: 0.87, t: '', k: 'b' }, { at: 10.31, len: 2.63, t: '', k: 'a' }, { at: 12.94, len: 3, t: '', k: 'b' }, { at: 15.94, len: 32, t: 'dados', k: 'c' },
    ],
    frames: [
      { tab: 'cabeçalho', shown: 8, hot: [0], marks: [{ at: 1.75, t: '112 bytes' }], note: 'O cabeçalho diz o tamanho do arquivo, a versão do formato e onde está cada tabela.' },
      { tab: 'textos e tipos', shown: 8, hot: [1, 2], marks: [{ at: 1.75, t: 'textos' }, { at: 6.81, t: 'fim dos tipos' }], note: 'A tabela de textos guarda a posição de cada nome, uma vez só. A de tipos diz quais desses textos são nomes de classes.' },
      { tab: 'assinaturas e campos', shown: 8, hot: [3, 4], marks: [{ at: 6.81, t: 'assinaturas e campos' }], note: 'As assinaturas dizem quais argumentos e retornos existem. A tabela de campos junta classe, tipo e nome.' },
      { tab: 'métodos', shown: 8, hot: [5], marks: [{ at: 10.31, t: '168 bytes' }], note: 'Cada método citado no código ocupa 8 bytes aqui. A posição nesta tabela é o número que aparece nas instruções, e ele tem 16 bits.' },
      { tab: 'classes', shown: 8, hot: [6], marks: [{ at: 12.94, t: '6 classes' }], note: 'A lista das classes definidas neste arquivo, com 32 bytes para cada uma.' },
      { tab: 'dados', shown: 8, hot: [7], marks: [{ at: 15.94, t: '2.048 bytes' }], note: 'O conteúdo de verdade: as letras dos textos e as instruções das funções. As tabelas anteriores apontam para cá.' },
    ],
  },
  'a-notas': {
    label: 'A escala de oom_score_adj', unit: 24, slots: 40, scale: 'de -1.000 a 1.000, 50 por quadrado',
    cells: [
      { at: 0, len: 20, t: 'sistema', k: 'a' }, { at: 20, len: 2, t: '0', k: 'c' }, { at: 22, len: 2, t: '', k: 'b' }, { at: 24, len: 6, t: '200', k: 'b' },
      { at: 30, len: 8, t: '500 a 700', k: 'a' }, { at: 38, len: 2, t: '', k: 'c' },
    ],
    frames: [
      { tab: 'cached', shown: 6, hot: [5], marks: [{ at: 38, t: '900 a 999' }], note: 'Aplicativos de que você já saiu. Estão na memória só para abrir mais rápido e são os primeiros a sair.' },
      { tab: 'em segundo plano', shown: 6, hot: [4], marks: [{ at: 30, t: '500' }], note: 'Serviços em segundo plano, a tela inicial e o aplicativo anterior. Vale a pena mantê-los, porque você costuma voltar para eles.' },
      { tab: 'percebido', shown: 6, hot: [3], marks: [{ at: 24, t: '200' }], note: 'O usuário percebe, mesmo sem ver. Um tocador de música com a tela apagada fica aqui.' },
      { tab: 'visível', shown: 6, hot: [2], marks: [{ at: 22, t: '100' }], note: 'Uma tela que aparece atrás de outra, como a que está sob uma janela pequena.' },
      { tab: 'na frente', shown: 6, hot: [1], marks: [{ at: 20, t: '0' }], note: 'A tela que você está usando. Se ela for encerrada, você vê o aplicativo sumir.' },
      { tab: 'sistema', shown: 6, hot: [0], marks: [{ at: 0, t: '-1.000' }], note: 'Processos do sistema. O system_server tem -900. Encerrar um deles pode reiniciar tudo.' },
    ],
  },
};
