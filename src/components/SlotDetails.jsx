import { useEffect } from 'react'
import { X, Radio, Clock3, Gauge, Terminal } from 'lucide-react'

export default function SlotDetails({ slot, onClose, onToggle }) {
  useEffect(() => {
    if (!slot) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [slot, onClose])

  if (!slot) return null

  const occupied = slot.status === 'Occupied'
  const payload = JSON.stringify(
    {
      topic: `parkpulse/zone-a/${slot.id}`,
      sensor_id: slot.sensorId,
      distance_cm: slot.distance,
      status: slot.status,
      actuator_led: occupied ? 'RED' : 'GREEN',
    },
    null,
    2
  )

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <aside
        className="slot-modal"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Details for parking slot ${slot.id}`}
      >
        <div className="modal-header">
          <div>
            <p>Parking slot inspection</p>
            <h2>Slot {slot.id}</h2>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close slot details"
          >
            <X size={18} />
          </button>
        </div>

        <div className={`modal-status ${occupied ? 'is-occupied' : 'is-available'}`}>
          <span aria-hidden="true" />
          <div>
            <small>Current parking status</small>
            <strong>{slot.status}</strong>
          </div>
        </div>

        <div className="detail-list">
          <div>
            <Radio size={18} />
            <span>
              <small>Sensor ID (Ultrasonic)</small>
              <strong>{slot.sensorId}</strong>
            </span>
          </div>
          <div>
            <Gauge size={18} />
            <span>
              <small>Latest ultrasonic reading</small>
              <strong>
                {slot.distance} cm ({occupied ? '< 20 cm threshold' : '≥ 20 cm threshold'})
              </strong>
            </span>
          </div>
          <div>
            <Clock3 size={18} />
            <span>
              <small>Last updated</small>
              <strong>
                {new Date(slot.updatedAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </strong>
            </span>
          </div>
        </div>

        <div className="telemetry-box">
          <div className="telemetry-head">
            <Terminal size={13} />
            <span>Conceptual MQTT Payload (Simulated)</span>
          </div>
          <pre>{payload}</pre>
        </div>

        <button
          type="button"
          className="primary-modal-button"
          onClick={() => onToggle(slot)}
        >
          {occupied ? 'Mark as Available' : 'Mark as Occupied'}
        </button>
      </aside>
    </div>
  )
}
