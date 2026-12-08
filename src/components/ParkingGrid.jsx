import ParkingSlot from './ParkingSlot.jsx'

export default function ParkingGrid({ slots, recentSlotId, onSlotClick }) {
  return (
    <section className="panel parking-panel" id="parking-map">
      <div className="panel-heading">
        <div>
          <p>Zone A · Ground floor (Click any slot for details)</p>
          <h2>Parking Layout</h2>
        </div>
        <div className="legend">
          <span>
            <i className="green" />
            Available
          </span>
          <span>
            <i className="red" />
            Occupied
          </span>
        </div>
      </div>

      <div className="parking-grid">
        {slots.map((slot) => (
          <ParkingSlot
            key={slot.id}
            slot={slot}
            isRecent={slot.id === recentSlotId}
            onClick={onSlotClick}
          />
        ))}
      </div>
    </section>
  )
}
