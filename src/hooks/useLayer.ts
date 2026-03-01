import { useCallback, useRef, useState } from 'react'
import type { AlignCode, ControlState, ShapeLayer } from '../types/shape'
import { resolvePosition } from '../utils/canvas'

let _idCounter = 1

export function useLayers() {
    const [layers, setLayers] = useState<ShapeLayer[]>([])
    const counterRef = useRef(_idCounter)

    const addLayer = useCallback((controls: ControlState) => {
        const { shape, color, size, position } = controls
        const { x, y } = resolvePosition(position.align as AlignCode, size)

        const layer: ShapeLayer = {
            id: counterRef.current++,
            type: shape,
            color,
            x,
            y,
            w: size.w,
            h: size.h,
            label: `${shape} [${position.align}]`,
        }

        setLayers(prev => [layer, ...prev])
    }, [])

    const deleteLayer = useCallback((id: number) => {
        setLayers(prev => prev.filter(l => l.id !== id))
    }, [])

    return { layers, addLayer, deleteLayer }
}