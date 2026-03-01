import { CANVAS_H, CANVAS_W } from '../constants'
import type { AlignCode, ShapeLayer, SizePreset } from '../types/shape'

export function resolvePosition(
  align: AlignCode,
  size: SizePreset
): { x: number; y: number } {
  const { w, h } = size
  const midX = (CANVAS_W - w) / 2
  const midY = (CANVAS_H - h) / 2

  const map: Record<AlignCode, { x: number; y: number }> = {
    TL: { x: 0,          y: 0     },
    TC: { x: midX,       y: 0     },
    TR: { x: CANVAS_W-w, y: 0     },
    ML: { x: 0,          y: midY  },
    C:  { x: midX,       y: midY  },
    MR: { x: CANVAS_W-w, y: midY  },
    BL: { x: 0,          y: CANVAS_H-h },
    BC: { x: midX,       y: CANVAS_H-h },
    BR: { x: CANVAS_W-w, y: CANVAS_H-h },
  }

  return map[align]
}

export function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: ShapeLayer
): void {
  const { type, color, x, y, w, h } = shape

  ctx.fillStyle = color
  ctx.beginPath()

  switch (type) {
    case 'Circle': {
      const r = Math.min(w, h) / 2
      ctx.arc(x + w / 2, y + h / 2, r, 0, Math.PI * 2)
      break
    }
    case 'Square': {
      ctx.rect(x, y, w, h)
      break
    }
    case 'Triangle': {
      ctx.moveTo(x + w / 2, y)
      ctx.lineTo(x + w,     y + h)
      ctx.lineTo(x,         y + h)
      ctx.closePath()
      break
    }
  }

  ctx.fill()
}

export function redrawCanvas(
  ctx: CanvasRenderingContext2D,
  layers: ShapeLayer[]
): void {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)
  ;[...layers].reverse().forEach(layer => drawShape(ctx, layer))
}