import type { PositionOption, ShapeType, SizePreset } from './types/shape'

export const CANVAS_W = 560
export const CANVAS_H = 420

export const SHAPE_OPTIONS: ShapeType[] = ['Circle', 'Square', 'Triangle']

export const COLOR_OPTIONS: string[] = [
  'Black',
  'Red',
  'Blue',
  'Green',
  'Gold',
  'Coral',
  'SlateBlue',
  'Teal',
]

export const SIZE_OPTIONS: SizePreset[] = [
  { label: '100×100', w: 100, h: 100 },
  { label: '200×200', w: 200, h: 200 },
  { label: '400×400', w: 400, h: 400 },
]

export const POSITION_OPTIONS: PositionOption[] = [
  { label: 'Top-Left',    align: 'TL' },
  { label: 'Top-Center',  align: 'TC' },
  { label: 'Top-Right',   align: 'TR' },
  { label: 'Mid-Left',    align: 'ML' },
  { label: 'Center',      align: 'C'  },
  { label: 'Mid-Right',   align: 'MR' },
  { label: 'Bot-Left',    align: 'BL' },
  { label: 'Bot-Center',  align: 'BC' },
  { label: 'Bot-Right',   align: 'BR' },
]

export const DEFAULT_SHAPE: ShapeType   = 'Circle'
export const DEFAULT_COLOR: string      = 'Black'
export const DEFAULT_SIZE: SizePreset   = SIZE_OPTIONS[1]  
export const DEFAULT_POSITION: PositionOption = POSITION_OPTIONS[4]