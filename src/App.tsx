import { Canvas }     from './components/Canvas'
import { Controls }   from './components/Controls'
import { LayerPanel } from './components/LayerPanel'
import { useLayers }  from './hooks/useLayer'
import { styles }     from './App.styles'

export default function App() {
  const { layers, addLayer, deleteLayer } = useLayers()

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Header */}
        <header style={styles.header}>
          <div style={styles.logo}>
            <div style={styles.logoOuter}>
              <div style={styles.logoInner} />
            </div>
          </div>
          <span style={styles.title}>Canvas</span>
        </header>

        {/* Body */}
        <div style={styles.body}>
          <Controls onAdd={addLayer} />
          <Canvas   layers={layers} />
          <LayerPanel layers={layers} onDelete={deleteLayer} />
        </div>

      </div>
    </div>
  )
}