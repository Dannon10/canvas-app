export type ShapeType = 'Circle' | 'Square' | 'Triangle'


export type AlignCode =
  | 'TL' | 'TC' | 'TR'
  | 'ML' | 'C'  | 'MR'
  | 'BL' | 'BC' | 'BR'

export interface PositionOption {
  label: string
  align: AlignCode
}


export interface SizePreset {
  label: string   
  w: number
  h: number
}


export interface ShapeLayer {
  id: number
  type: ShapeType
  color: string      
  x: number          
  y: number          
  w: number          
  h: number         
  label: string      
}


export interface ControlState {
  shape: ShapeType
  color: string
  size: SizePreset
  position: PositionOption
}