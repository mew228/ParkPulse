import { Radio, Wifi, Activity, ArrowUpRight } from 'lucide-react'

export default function SensorPanel({ slots, autoSimulation }) {
  const average = Math.round(slots.reduce((sum, s) => sum + s.distance, 0) / slots.length)

  return (
    <section className="panel sensor-panel" id="sensors">
      <div className="panel-heading">
        <div>
          <p>IoT infrastructure · Ultrasonic array</p>
          <h2>Sensor Monitoring</h2>
        </div>
        <div className="live-badge" title="Simulated data transmission active">
          <span className={autoSimulation ? 'pulsing' : ''} />
          {autoSimulation ? 'TX ACTIVE' : 'ONLINE'}
        </div>
      </div>

      <div className="sensor-stats">
        <div>
          <Radio size={16} />
          <span>
            <small>Connected</small>
            <strong>{slots.length}</strong>
          </span>
        </div>
        <div>
          <Wifi size={16} />
          <span>
            <small>Online</small>
            <strong>{slots.length}</strong>
          </span>
        </div>
        <div>
          <Activity size={16} />
          <span>
            <small>Avg. distance</small>
            <strong>{average} cm</strong>
          </span>
        </div>
      </div>

      <div className="sensor-readings">
        <div className="reading-heading">
          <span>All 12 ultrasonic sensors (US-01 to US-12)</span>
          <ArrowUpRight size={14} />
        </div>
        <div className="readings-grid">
          {slots.map((s) => (
            <div className="reading-row" key={s.id}>
              <span title={`Sensor ${s.sensorId}`}>{s.id}</span>
              <div className="reading-track">
                <i
                  style={{ width: `${Math.min(100, Math.round((s.distance / 75) * 100))}%` }}
                  className={s.status === 'Occupied' ? 'red' : 'green'}
                />
              </div>
              <strong>{s.distance} cm</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="logic-note">
        <strong>Simulated Ultrasonic Detection Logic</strong>
        <p>
          <span>&lt; 20 cm</span> Vehicle detected · Occupied
        </p>
        <p>
          <span>≥ 20 cm</span> No vehicle detected · Available
        </p>
      </div>
    </section>
  )
}
