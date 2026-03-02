import { useEffect, useRef } from 'react'
import { CANVAS_H, CANVAS_W } from '../constants'
import type { ShapeLayer } from '../types/shape'
import { redrawCanvas } from '../utils/canvas'
import styles from './Canvas.module.css'

interface CanvasProps {
    layers: ShapeLayer[]
}

export function Canvas({ layers }: CanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        redrawCanvas(ctx, layers)
    }, [layers])

    return (
        <div className={styles.wrapper}>
            <div className={`${styles.tick} ${styles.tickTopLeft}`} />
            <div className={`${styles.tick} ${styles.tickTopRight}`} />
            <div className={`${styles.tick} ${styles.tickBottomLeft}`} />
            <div className={`${styles.tick} ${styles.tickBottomRight}`} />
            <canvas
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className={styles.canvas}
            />
        </div>
    )
}