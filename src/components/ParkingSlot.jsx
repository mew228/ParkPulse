import { CarFront, Radio } from 'lucide-react'

export default function ParkingSlot({ slot, isRecent, onClick }) {
  const occupied = slot.status === 'Occupied'
  return (
    <button
      type="button"
      className={`parking-slot ${occupied ? 'occupied' : 'available'} ${isRecent ? 'recent-update' : ''}`}
      onClick={() => onClick(slot)}
      aria-label={`Parking slot ${slot.id}, ${slot.status}, sensor ${slot.sensorId}, distance ${slot.distance} centimetres`}
    >
      <div className="slot-top">
        <strong>{slot.id}</strong>
        <span>
          <i aria-hidden="true" />
          {slot.status}
        </span>
      </div>

      <div className="vehicle-space">
        {occupied ? (
          <div className="vehicle">
            <CarFront size={32} />
          </div>
        ) : (
          <div className="empty-mark">Available</div>
        )}
      </div>

      <div className="slot-bottom">
        <span>
          <Radio size={12} />
          {slot.sensorId}
        </span>
        <strong>{slot.distance} cm</strong>
      </div>
    </button>
  )
}
