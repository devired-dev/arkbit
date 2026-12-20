import type { Track } from '~/lesson/track';
import { MONGO_COMMIT } from './source.mjs';

export const MONGODB: Track = {
  name: 'MongoDB',
  base: '/mongodb/',
  dir: 'mongodb',
  slugPrefix: 'mongodb-',
  title: 'MongoDB por dentro',
  description: 'Trilha sobre o funcionamento interno do MongoDB: BSON, WiredTiger, cache, versões, conflitos, transações, journal, checkpoint, índices, escolha de planos, agregação, réplicas, eleição, rollback, change streams e sharding.',
  intro: 'O MongoDB é um banco de dados que guarda documentos, parecidos com objetos JSON, em vez de linhas de uma tabela. Nesta trilha, acompanhamos no código do próprio banco o que acontece com um documento: como ele vira bytes, como é encontrado, como é copiado para outros servidores e como uma coleção é dividida entre várias máquinas. Basta já ter feito um find e um updateOne. Os outros termos são explicados quando aparecem.',
  source: 'Código do MongoDB 8.3.18,',
  commit: `https://github.com/mongodb/mongo/commit/${MONGO_COMMIT}`,
  parts: [
    { title: 'Documentos', text: 'O caminho de um comando até a resposta, o formato binário dos documentos e a comparação entre valores de tipos diferentes.' },
    { title: 'Os dados no disco', text: 'O WiredTiger é a parte do MongoDB que grava os dados. Aqui estão os arquivos, as páginas e a memória que ele administra.' },
    { title: 'Várias operações', text: 'Como leituras e escritas simultâneas convivem, e o que acontece quando duas querem mudar o mesmo documento.' },
    { title: 'Depois de uma queda', text: 'Os dois mecanismos que permitem recuperar os dados se o servidor for desligado de repente.' },
    { title: 'Índices', text: 'Como uma chave de índice é gravada, por que a ordem dos campos importa tanto e o que muda quando um campo é uma lista.' },
    { title: 'A consulta', text: 'O MongoDB escolhe um plano testando os candidatos de verdade. Esta parte trata dessa escolha e das agregações.' },
    { title: 'Réplicas', text: 'Vários servidores mantêm cópias dos mesmos dados. Um deles recebe as escritas, e os outros escolhem um substituto quando ele some.' },
    { title: 'Sharding', text: 'Uma coleção grande pode ser dividida entre vários servidores. A escolha do campo que define a divisão decide se isso ajuda ou atrapalha.' },
  ],
};
