export interface Cell { at: number; len: number; t: string; k: string }
export interface Mark { at: number; t: string; k?: string }
export interface StripFrame { tab: string; note: string; shown: number; hot?: number[]; marks: Mark[]; arc?: [number, number]; low?: number[] }
export interface StripScene { label: string; unit: number; slots: number; scale: string; cells: Cell[]; low?: { name: string; cells: Cell[] }; frames: StripFrame[] }
