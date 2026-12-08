import {
  LayoutDashboard,
  MapPinned,
  RadioTower,
  Activity,
  Cpu,
  Info,
  CircleParking,
  X,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'parking-map', label: 'Parking Map', icon: MapPinned },
  { id: 'sensors', label: 'Sensors', icon: RadioTower },
  { id: 'activity', label: 'Activity Log', icon: Activity },
  { id: 'architecture', label: 'Architecture', icon: Cpu },
  { id: 'concepts', label: 'IoT Concepts', icon: Info },
]

export default function Sidebar({ open, activeSection, onNavigate, onClose }) {
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Primary navigation">
      <div className="brand">
        <div className="brand-mark">
          <CircleParking size={24} />
        </div>
        <div className="brand-text">
          <strong>ParkPulse</strong>
          <span>Smart IoT Parking</span>
        </div>
        <button
          type="button"
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            type="button"
            key={id}
            className={activeSection === id ? 'active' : ''}
            onClick={() => onNavigate(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="mini-status">
          <span aria-hidden="true" />
          System operational
        </div>
        <small>Software simulation · CDS4011</small>
      </div>
    </aside>
  )
}
