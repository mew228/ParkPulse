import { useEffect, useRef, useState } from 'react'
import { Menu, Wifi, CalendarDays, Bell, Radio, CircleParking, X } from 'lucide-react'

export default function Header({
  onMenu,
  autoSimulation,
  activities,
  unreadCount,
  onMarkRead,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const popoverRef = useRef(null)

  const date = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  useEffect(() => {
    if (!notifOpen) return
    const handleOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setNotifOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [notifOpen])

  const toggleNotifications = () => {
    const next = !notifOpen
    setNotifOpen(next)
    if (next && unreadCount > 0) {
      onMarkRead()
    }
  }

  return (
    <header className="topbar">
      <div className="header-left">
        <button
          type="button"
          className="icon-button menu-button"
          onClick={onMenu}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <div className="mobile-brand" aria-hidden="true">
          <CircleParking size={18} />
        </div>
        <div>
          <p>Operations overview · Software Simulation</p>
          <h1>ParkPulse Dashboard</h1>
        </div>
      </div>

      <div className="header-actions">
        <div className="date-chip" title="Current date">
          <CalendarDays size={15} />
          <span>{date}</span>
        </div>

        <div
          className={`sim-status ${autoSimulation ? 'is-auto' : 'is-manual'}`}
          title="Simulation status"
        >
          <Radio size={14} />
          <span>{autoSimulation ? 'Live Sim · Auto (8s)' : 'Live Sim · Ready'}</span>
        </div>

        <div className="sensor-status" title="All 12 simulated sensors connected">
          <Wifi size={15} />
          <span>All Sensors Online</span>
        </div>

        <div className="notification-wrap" ref={popoverRef}>
          <button
            type="button"
            className="icon-button notification"
            onClick={toggleNotifications}
            aria-label="View system notifications"
            aria-expanded={notifOpen}
          >
            <Bell size={18} />
            {unreadCount > 0 && <i aria-label={`${unreadCount} unread alerts`} />}
          </button>

          {notifOpen && (
            <div className="notif-popover" role="dialog" aria-label="Recent notifications">
              <div className="notif-header">
                <strong>System Notifications</strong>
                <button
                  type="button"
                  className="notif-close"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Close notifications"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="notif-body">
                {activities.length === 0 ? (
                  <p className="notif-empty">
                    No parking events yet. Trigger an entry, exit, or start Auto Simulation.
                  </p>
                ) : (
                  activities.slice(0, 5).map((item) => (
                    <div className="notif-item" key={item.id}>
                      <span className={`notif-dot ${item.type}`} />
                      <div>
                        <strong>{item.description}</strong>
                        <small>
                          {new Date(item.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}
                        </small>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
