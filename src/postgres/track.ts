import type { Track } from '~/lesson/track';
import { PG_COMMIT } from './source.mjs';

export const POSTGRES: Track = {
  name: 'PostgreSQL',
  base: '/postgres/',
  dir: 'postgres',
  slugPrefix: 'postgres-',
  title: 'PostgreSQL por dentro',
  description: 'Trilha sobre o funcionamento interno do PostgreSQL: processos, páginas, linhas, TOAST, shared buffers, MVCC, snapshots, bloqueios, VACUUM, HOT, WAL, checkpoint, replicação, índices, estatísticas, planejador, joins e paralelismo.',
  intro: 'O PostgreSQL é um banco de dados relacional: você descreve em SQL o que quer, e ele decide como buscar. Nesta trilha, acompanhamos esse trabalho no código do próprio banco, desde a chegada de uma consulta até os bytes gravados no disco. Basta saber escrever um SELECT e um UPDATE. Os outros termos são explicados quando aparecem.',
  source: 'Código do PostgreSQL 18.7,',
  commit: `https://github.com/postgres/postgres/commit/${PG_COMMIT}`,
  parts: [
    { title: 'A consulta chega', text: 'Os processos que formam o servidor e as etapas que transformam um texto em SQL em um resultado.' },
    { title: 'Os dados no disco', text: 'Como uma tabela é dividida em páginas, como cada linha é gravada e o que fica guardado na memória.' },
    { title: 'Várias transações', text: 'Como muitas conexões leem e alteram as mesmas linhas ao mesmo tempo, e o que acontece quando duas querem mudar a mesma.' },
    { title: 'A limpeza', text: 'Atualizar e apagar deixa linhas antigas para trás. Esta parte trata de quem as remove e do que acontece quando ninguém remove.' },
    { title: 'Depois de uma queda', text: 'O registro que permite recuperar os dados se o servidor for desligado de repente, e que também alimenta as réplicas.' },
    { title: 'Índices', text: 'As estruturas que permitem achar uma linha sem ler a tabela inteira, e em que situação cada uma serve.' },
    { title: 'A escolha do plano', text: 'Uma mesma consulta pode ser executada de várias formas. O planejador estima o custo de cada uma e fica com a menor.' },
    { title: 'A execução', text: 'Como o plano escolhido é executado, como duas tabelas são combinadas e como o trabalho é dividido entre processos.' },
  ],
};
