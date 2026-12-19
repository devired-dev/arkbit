export interface Bar { from: number; to: number; t?: string; s?: string; k?: string }
export interface TimelineScene { end: number; tracks: { name: string; bars: Bar[] }[]; ticks?: number; hold?: { from: number; to: number; t: string } }
