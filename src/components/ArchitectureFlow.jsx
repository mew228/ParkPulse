import { Radar, Cpu, Wifi, LayoutDashboard, ArrowRight, Info } from 'lucide-react'

const STEPS = [
  {
    icon: Radar,
    title: '1. Ultrasonic Sensor',
    badge: 'HC-SR04 (Concept)',
    desc: 'Detects the distance (cm) between the overhead/bay sensor and a vehicle.',
  },
  {
    icon: Cpu,
    title: '2. Embedded Controller',
    badge: 'ESP32 Simulation',
    desc: 'Evaluates the < 20 cm threshold and controls the local status LED actuator.',
  },
  {
    icon: Wifi,
    title: '3. Wireless Communication',
    badge: 'Wi-Fi / MQTT Simulation',
    desc: 'Represents M2M telemetry packet transmission to the central system.',
  },
  {
    icon: LayoutDashboard,
    title: '4. Central Dashboard',
    badge: 'React Application',
    desc: 'Displays live parking availability, recalculates stats, and logs events.',
  },
]

export default function ArchitectureFlow() {
  return (
    <section className="panel architecture-panel" id="architecture">
      <div className="panel-heading">
        <div>
          <p>Simulated IoT system architecture</p>
          <h2>How ParkPulse Works</h2>
        </div>
        <span className="simulation-label">Conceptual software simulation</span>
      </div>

      <div className="architecture-flow">
        {STEPS.map(({ icon: Icon, title, badge, desc }, i) => (
          <div className="flow-step-wrap" key={title}>
            <div className="flow-step">
              <div className="flow-icon">
                <Icon size={21} />
              </div>
              <strong>{title}</strong>
              <span className="flow-badge">{badge}</span>
              <p className="flow-desc">{desc}</p>
            </div>
            {i < STEPS.length - 1 && <ArrowRight className="flow-arrow" size={18} />}
          </div>
        ))}
      </div>

      <div className="arch-disclaimer">
        <Info size={14} />
        <span>
          Academic Simulation Note: ESP32, ultrasonic sensors, and Wi-Fi/MQTT are modeled as
          conceptual layers in this frontend application. No physical hardware or live MQTT broker
          is connected.
        </span>
      </div>
    </section>
  )
}
