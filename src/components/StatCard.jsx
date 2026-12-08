import { CarFront, CheckCircle2, ParkingCircle, Gauge } from 'lucide-react'

const icons = {
  total: ParkingCircle,
  available: CheckCircle2,
  occupied: CarFront,
  rate: Gauge,
}

export default function StatCard({ type, label, value, suffix }) {
  const Icon = icons[type]
  return (
    <article className={`stat-card ${type}`}>
      <div className="stat-icon">
        <Icon size={20} />
      </div>
      <div>
        <p>{label}</p>
        <h2>
          {value}
          {suffix ? <small>{suffix}</small> : null}
        </h2>
      </div>
    </article>
  )
}
