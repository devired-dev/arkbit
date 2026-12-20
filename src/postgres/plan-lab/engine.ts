export const TABLE = { pages: 7353, rows: 1_000_000, indexPages: 1136, height: 2 };
const SEQ_PAGE = 1, CPU_TUPLE = 0.01, CPU_INDEX_TUPLE = 0.005, CPU_OPERATOR = 0.0025;

export interface Options { rows: number; random: number; ordered: boolean }
export interface Plan { id: 'seq' | 'bitmap' | 'index'; name: string; cost: number; pages: number }

function heapPages(rows: number) {
  const T = TABLE.pages;
  return Math.min(T, Math.ceil((2 * T * rows) / (2 * T + rows)));
}

function indexAccess(rows: number, random: number) {
  const pages = Math.ceil((rows * TABLE.indexPages) / TABLE.rows);
  const descent = Math.ceil(Math.log2(TABLE.rows)) * CPU_OPERATOR + (TABLE.height + 1) * 50 * CPU_OPERATOR;
  return pages * random + rows * (CPU_INDEX_TUPLE + CPU_OPERATOR) + descent;
}

export function plans({ rows, random, ordered }: Options): Plan[] {
  const T = TABLE.pages, index = indexAccess(rows, random);
  const scattered = heapPages(rows), packed = Math.ceil((rows / TABLE.rows) * T);
  const perPage = scattered >= 2 ? random - (random - SEQ_PAGE) * Math.sqrt(scattered / T) : random;
  const heap = ordered ? random + (packed - 1) * SEQ_PAGE : scattered * random;
  return [
    { id: 'seq', name: 'Seq Scan', pages: T, cost: T * SEQ_PAGE + TABLE.rows * (CPU_TUPLE + CPU_OPERATOR) },
    { id: 'bitmap', name: 'Bitmap Heap Scan', pages: scattered, cost: index + rows * 0.1 * CPU_OPERATOR + scattered * perPage + rows * (CPU_TUPLE + CPU_OPERATOR) },
    { id: 'index', name: 'Index Scan', pages: ordered ? packed : scattered, cost: index + heap + rows * CPU_TUPLE },
  ];
}

export const cheapest = (list: Plan[]) => list.reduce((a, b) => (b.cost < a.cost ? b : a));

export const rowsAt = (step: number) => Math.round(10 ** (step / 20));
