import { useState } from 'react'
import {
    COLOR_OPTIONS,
    DEFAULT_COLOR,
    DEFAULT_POSITION,
    DEFAULT_SHAPE,
    DEFAULT_SIZE,
    POSITION_OPTIONS,
    SHAPE_OPTIONS,
    SIZE_OPTIONS,
} from '../constants'
import type { AlignCode, ControlState, PositionOption, ShapeType, SizePreset } from '../types/shape'
import styles from './controls.module.css'

interface ControlsProps {
    onAdd: (state: ControlState) => void
}

export function Controls({ onAdd }: ControlsProps) {
    const [shape, setShape] = useState<ShapeType>(DEFAULT_SHAPE)
    const [color, setColor] = useState<string>(DEFAULT_COLOR)
    const [size, setSize] = useState<SizePreset>(DEFAULT_SIZE)
    const [position, setPosition] = useState<PositionOption>(DEFAULT_POSITION)

    function handleAdd() {
        onAdd({ shape, color, size, position })
    }

    return (
        <aside className={styles.panel}>
            <div className={styles.panelHeader}>
                <span className={styles.panelHeaderDot} />
                <span className={styles.panelHeaderText}>CONTROLS</span>
            </div>

            <Field label="SHAPE">
                <SelectInput
                    value={shape}
                    options={SHAPE_OPTIONS.map(s => ({ label: s, value: s }))}
                    onChange={v => setShape(v as ShapeType)}
                />
            </Field>

            <Field label="COLOR">
                <SelectInput
                    value={color}
                    options={COLOR_OPTIONS.map(c => ({ label: c, value: c }))}
                    onChange={setColor}
                />
                <div className={styles.swatch} style={{ background: color.toLowerCase() }} />
            </Field>

            <Field label="SIZE FIT">
                <SelectInput
                    value={size.label}
                    options={SIZE_OPTIONS.map(s => ({ label: s.label, value: s.label }))}
                    onChange={v => setSize(SIZE_OPTIONS.find(s => s.label === v)!)}
                />
            </Field>

            <Field label="POSITION">
                <SelectInput
                    value={position.label}
                    options={POSITION_OPTIONS.map(p => ({ label: p.label, value: p.label }))}
                    onChange={v => setPosition(POSITION_OPTIONS.find(p => p.label === v)!)}
                />
                <PositionGrid
                    selected={position.align}
                    onSelect={align => setPosition(POSITION_OPTIONS.find(p => p.align === align)!)}
                />
            </Field>

            <button className={styles.addBtn} onClick={handleAdd}>
                <span className={styles.addBtnPlus}>+</span> ADD SHAPE
            </button>
        </aside>
    )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className={styles.field}>
            <span className={styles.fieldLabel}>{label}</span>
            {children}
        </div>
    )
}

interface SelectOption { label: string; value: string }
function SelectInput({ value, options, onChange }: {
    value: string
    options: SelectOption[]
    onChange: (v: string) => void
}) {
    return (
        <div className={styles.selectWrapper}>
            <select
                value={value}
                onChange={e => onChange(e.target.value)}
                className={styles.select}
            >
                {options.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
            <span className={styles.selectCaret}>▾</span>
        </div>
    )
}

const GRID_ORDER: AlignCode[] = ['TL', 'TC', 'TR', 'ML', 'C', 'MR', 'BL', 'BC', 'BR']

function PositionGrid({ selected, onSelect }: {
    selected: AlignCode
    onSelect: (a: AlignCode) => void
}) {
    return (
        <div className={styles.grid}>
            {GRID_ORDER.map(code => {
                const active = selected === code
                return (
                    <button
                        key={code}
                        title={code}
                        onClick={() => onSelect(code)}
                        className={styles.gridCell}
                        style={{
                            background: active ? 'var(--neon)' : 'var(--surface-elevated)',
                            boxShadow: active ? '0 0 8px var(--neon-glow)' : 'none',
                            border: `1px solid ${active ? 'var(--neon)' : 'var(--border)'}`,
                        }}
                    >
                        <div
                            className={styles.gridCellDot}
                            style={{ background: active ? 'var(--bg)' : 'var(--text-muted)' }}
                        />
                    </button>
                )
            })}
        </div>
    )
}