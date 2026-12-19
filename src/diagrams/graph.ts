export type NodeSpec = { id: string; x: number; y: number; w: number; h?: number; t: string; s?: string; k?: string };
export type EdgeOpts = { side?: 'left' | 'right' | 'west' | 'back' | 'steps'; cls?: string; label?: string; ox?: number; ix?: number; lx?: number; ly?: number; dy?: number };
export type EdgeSpec = [string, string, EdgeOpts?];
export type GraphSpec = { w: number; h: number; nodes: NodeSpec[]; edges: EdgeSpec[]; flow?: number[]; back?: number[]; red?: boolean; order?: (string | number)[] };
