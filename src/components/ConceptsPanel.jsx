import {
  ChevronDown,
  Network,
  Activity,
  CarFront,
  Building2,
  Share2,
  Cpu,
  CircuitBoard,
  LayoutDashboard,
  RadioTower,
  ShieldCheck,
  Leaf,
} from 'lucide-react'

const CONCEPTS = [
  {
    icon: Network,
    title: 'Internet of Things',
    desc: 'Simulated connected ultrasonic parking sensors (US-01 to US-12) in a unified network.',
  },
  {
    icon: Activity,
    title: 'Functional Characteristics',
    desc: 'Real-time monitoring, automated state updates, and threshold-based data processing.',
  },
  {
    icon: CarFront,
    title: 'Smart Transportation',
    desc: 'Efficient parking bay utilization with instant availability visibility.',
  },
  {
    icon: Building2,
    title: 'Smart Cities',
    desc: 'Reduces cruising time and urban traffic congestion through digital infrastructure.',
  },
  {
    icon: Share2,
    title: 'M2M Communication',
    desc: 'Conceptual machine-to-machine flow from sensor nodes to the central dashboard.',
  },
  {
    icon: Cpu,
    title: 'Embedded Systems',
    desc: 'Simulated ultrasonic distance sensing, ESP32 threshold logic, and slot LED actuators.',
  },
  {
    icon: CircuitBoard,
    title: 'Hardware Architecture',
    desc: 'Conceptual sensor → microcontroller → wireless transceiver pipeline.',
  },
  {
    icon: LayoutDashboard,
    title: 'Software Architecture',
    desc: 'Modular React component architecture with browser LocalStorage persistence.',
  },
  {
    icon: RadioTower,
    title: 'Communication Software',
    desc: 'Conceptual Wi-Fi / MQTT publish-subscribe telemetry messaging layer.',
  },
  {
    icon: ShieldCheck,
    title: 'IoT & Cloud Reliability',
    desc: 'Availability monitoring (12/12 sensors online) and consistent sensor state integrity.',
  },
]

export default function ConceptsPanel({ open, onToggle }) {
  return (
    <section className="panel concepts-panel" id="concepts">
      <button
        type="button"
        className="concepts-trigger"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="concepts-content"
      >
        <div>
          <p>Academic relevance · CDS4011 Embedded Computing for IoT</p>
          <h2>IoT Concepts Demonstrated</h2>
        </div>
        <ChevronDown size={20} className={open ? 'rotated' : ''} />
      </button>

      {open && (
        <div className="concept-content" id="concepts-content">
          <div className="concept-grid">
            {CONCEPTS.map(({ icon: Icon, title, desc }) => (
              <div className="concept-item" key={title}>
                <div className="concept-icon">
                  <Icon size={16} />
                </div>
                <span>
                  <strong>{title}</strong>
                  <small>{desc}</small>
                </span>
              </div>
            ))}
          </div>

          <p className="society-benefit">
            <Leaf size={18} />
            <span>
              <strong>Societal Benefit:</strong> By guiding drivers directly to open bays, smart
              parking reduces unnecessary vehicle cruising, lowers fuel consumption and emissions,
              saves commuter time, and improves urban parking efficiency.
            </span>
          </p>
        </div>
      )}
    </section>
  )
}
