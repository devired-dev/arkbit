export interface Region { name: string; x: number; y: number; cols: number; rows: number; w: number; h: number }
export interface MemoryFrame { tab: string; note: string; cells: string[]; names?: string[]; top?: number }
export interface MemoryScene { h: number; regions: Region[]; frames: MemoryFrame[]; legend: [string, string][]; limit?: number }
