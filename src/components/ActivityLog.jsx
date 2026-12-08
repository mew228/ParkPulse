import { LogIn, LogOut, Radio, Clock3 } from 'lucide-react'

export default function ActivityLog({ activities }) {
  const getIcon = (type) => (type === 'entry' ? LogIn : type === 'exit' ? LogOut : Radio)

  return (
    <section className="panel activity-panel" id="activity">
      <div className="panel-heading">
        <div>
          <p>Latest 8 system events</p>
          <h2>Recent Activity</h2>
        </div>
      </div>

      <div className="activity-list">
        {activities.length === 0 ? (
          <div className="empty-log">
            <Clock3 size={22} />
            <p>No activity recorded yet</p>
            <span>Simulate a vehicle entry/exit or click a slot to log events.</span>
          </div>
        ) : (
          activities.slice(0, 8).map((activity) => {
            const Icon = getIcon(activity.type)
            return (
              <div className="activity-item" key={activity.id}>
                <div className={`activity-icon ${activity.type}`}>
                  <Icon size={15} />
                </div>
                <div className="activity-text">
                  <strong>{activity.description}</strong>
                  <span>
                    {activity.slotId ? `Slot ${activity.slotId}` : 'System'} ·{' '}
                    {new Date(activity.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}
