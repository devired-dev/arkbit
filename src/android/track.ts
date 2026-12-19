import type { Track } from '~/lesson/track';
import { ANDROID_COMMIT, ANDROID_TAG } from './source.mjs';

export const ANDROID: Track = {
  name: 'Android',
  base: '/android/',
  dir: 'android',
  slugPrefix: 'android-',
  title: 'Android por dentro',
  description: 'Trilha sobre o funcionamento interno do Android: APK, DEX, instalação, boot, Zygote, Binder, ciclo de vida, filas de mensagens, ART, coleta de lixo, toque, vsync, SurfaceFlinger, Compose, segurança e energia.',
  intro: 'O Android é o sistema que roda na maioria dos celulares. Nesta trilha, acompanhamos um aplicativo pequeno, do arquivo APK até o momento em que ele aparece na tela e responde a um toque, lendo o código do próprio sistema. Basta já ter programado em alguma linguagem. Os termos do Android são explicados quando aparecem.',
  source: `Código do ${ANDROID_TAG},`,
  commit: `https://github.com/aosp-mirror/platform_frameworks_base/commit/${ANDROID_COMMIT}`,
  parts: [
    { title: 'O pacote', text: 'O que existe dentro de um APK, como ficam o código e os recursos e o que o sistema faz quando você instala um aplicativo.' },
    { title: 'O sistema liga', text: 'Do primeiro processo do Linux até os serviços do Android, e o processo do qual todos os aplicativos são copiados.' },
    { title: 'Processos que conversam', text: 'Cada aplicativo roda separado dos outros e do sistema. O Binder é o mecanismo que permite que um chame funções do outro.' },
    { title: 'O aplicativo abre', text: 'O que acontece depois do toque no ícone, como a thread principal trabalha e quando o sistema decide encerrar um processo.' },
    { title: 'O código roda', text: 'A máquina virtual do Android: o interpretador, os compiladores, os perfis de uso e o coletor de lixo.' },
    { title: 'Até a tela', text: 'O caminho de um toque até a view certa e o caminho de uma mudança na tela até os pixels.' },
    { title: 'Limites', text: 'O que impede um aplicativo de mexer nos outros, como o Android fala com o hardware e como ele economiza bateria.' },
  ],
};
