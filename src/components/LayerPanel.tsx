import type { ShapeLayer } from '../types/shape'
import styles from './layerPanel.module.css'

interface LayerPanelProps {
    layers: ShapeLayer[]
    onDelete: (id: number) => void
}

export function LayerPanel({ layers, onDelete }: LayerPanelProps) {
    return (
        <aside className={styles.panel}>
            <div className={styles.panelHeader}>
                <span className={styles.count}>{String(layers.length).padStart(2, '0')}</span>
                <span className={styles.headingText}>LAYERS</span>
            </div>

            {layers.length === 0 ? (
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>◻</div>
                    <p className={styles.emptyText}>No layers yet.</p>
                    <p className={styles.emptySubtext}>Add a shape to begin.</p>
                </div>
            ) : (
                <ul className={styles.list}>
                    {layers.map((layer, index) => (
                        <LayerRow
                            key={layer.id}
                            layer={layer}
                            index={index + 1}
                            onDelete={onDelete}
                        />
                    ))}
                </ul>
            )}
        </aside>
    )
}

interface LayerRowProps {
    layer: ShapeLayer
    index: number
    onDelete: (id: number) => void
}

function LayerRow({ layer, index, onDelete }: LayerRowProps) {
    return (
        <li className={styles.row}>
            <span className={styles.rowIndex}>{String(index).padStart(2, '0')}</span>
            <div
                className={styles.dot}
                style={{
                    background: layer.color.toLowerCase(),
                    boxShadow: `0 0 6px ${layer.color.toLowerCase()}88`,
                }}
            />
            <span className={styles.label}>{layer.label}</span>
            <button
                aria-label={`Delete ${layer.label}`}
                onClick={() => onDelete(layer.id)}
                className={styles.deleteBtn}
            >
                ×
            </button>
        </li>
    )
}