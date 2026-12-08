import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  LogIn,
  LogOut,
  RotateCcw,
  Play,
  Pause,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
} from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import StatCard from './components/StatCard.jsx'
import ParkingGrid from './components/ParkingGrid.jsx'
import SlotDetails from './components/SlotDetails.jsx'
import SensorPanel from './components/SensorPanel.jsx'
import ActivityLog from './components/ActivityLog.jsx'
import ArchitectureFlow from './components/ArchitectureFlow.jsx'
import ConceptsPanel from './components/ConceptsPanel.jsx'

const STORAGE_KEY = 'parkpulse-v1'
const OCCUPIED_DEFAULTS = new Set(['P02', 'P04', 'P07', 'P09', 'P11'])

function getSimulatedDistance(occupied) {
  return occupied ? 6 + Math.floor(Math.random() * 12) : 24 + Math.floor(Math.random() * 48)
}

function createInitialSlots() {
  const now = new Date().toISOString()
  return Array.from({ length: 12 }, (_, i) => {
    const id = `P${String(i + 1).padStart(2, '0')}`
    const occupied = OCCUPIED_DEFAULTS.has(id)
    return {
      id,
      sensorId: `US-${String(i + 1).padStart(2, '0')}`,
      status: occupied ? 'Occupied' : 'Available',
      distance: occupied ? 8 + ((i * 3) % 11) : 28 + ((i * 7) % 43),
      updatedAt: now,
    }
  })
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) throw new Error('empty')
    const saved = JSON.parse(raw)
    if (Array.isArray(saved?.slots) && saved.slots.length === 12) {
      const validSlots = saved.slots.every(
        (s) =>
          typeof s?.id === 'string' &&
          typeof s?.sensorId === 'string' &&
          (s?.status === 'Occupied' || s?.status === 'Available') &&
          typeof s?.distance === 'number'
      )
      if (validSlots) {
        return {
          slots: saved.slots,
          activities: Array.isArray(saved.activities) ? saved.activities.slice(0, 8) : [],
          autoSimulation: Boolean(saved.autoSimulation),
        }
      }
    }
  } catch {
    // Fall back to clean defaults if LocalStorage is unavailable or malformed
  }
  return { slots: createInitialSlots(), activities: [], autoSimulation: false }
}

function createActivityEntry(slotId, occupied) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    description: occupied
      ? `Vehicle entered parking slot ${slotId}`
      : `Parking slot ${slotId} became available`,
    slotId,
    type: occupied ? 'entry' : 'exit',
    timestamp: new Date().toISOString(),
  }
}

export default function App() {
  const [initialState] = useState(loadSavedState)
  const [parking, setParking] = useState({
    slots: initialState.slots,
    activities: initialState.activities,
  })
  const [autoSimulation, setAutoSimulation] = useState(initialState.autoSimulation)
  const [selectedSlotId, setSelectedSlotId] = useState(null)
  const [recentSlotId, setRecentSlotId] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('dashboard')
  const [conceptsOpen, setConceptsOpen] = useState(false)
  const [showResetModal, setShowResetModal] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [toast, setToast] = useState(null)

  const toastTimer = useRef(null)
  const recentTimer = useRef(null)
  const slotsRef = useRef(parking.slots)

  useEffect(() => {
    slotsRef.current = parking.slots
  }, [parking.slots])

  const notify = useCallback((message, type = 'success') => {
    window.clearTimeout(toastTimer.current)
    setToast({ message, type })
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  const flashRecentSlot = useCallback((slotId) => {
    window.clearTimeout(recentTimer.current)
    setRecentSlotId(slotId)
    recentTimer.current = window.setTimeout(() => setRecentSlotId(null), 1600)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          slots: parking.slots,
          activities: parking.activities,
          autoSimulation,
        })
      )
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }, [parking, autoSimulation])

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(recentTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!showResetModal) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') setShowResetModal(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [showResetModal])

  const { slots, activities } = parking
  const availableCount = slots.filter((s) => s.status === 'Available').length
  const occupiedCount = slots.length - availableCount
  const occupancyRate = Math.round((occupiedCount / slots.length) * 100)
  const selectedSlot = slots.find((s) => s.id === selectedSlotId) || null

  const applySlotChange = useCallback(
    (slotId, occupied) => {
      const now = new Date().toISOString()
      const distance = getSimulatedDistance(occupied)
      const entry = createActivityEntry(slotId, occupied)

      setParking((prev) => ({
        slots: prev.slots.map((slot) =>
          slot.id === slotId
            ? {
                ...slot,
                status: occupied ? 'Occupied' : 'Available',
                distance,
                updatedAt: now,
              }
            : slot
        ),
        activities: [entry, ...prev.activities].slice(0, 8),
      }))
      setUnreadCount((c) => Math.min(8, c + 1))
      flashRecentSlot(slotId)
    },
    [flashRecentSlot]
  )

  const vehicleEntry = () => {
    const candidate = slots.find((s) => s.status === 'Available')
    if (!candidate) {
      notify('All parking slots are currently occupied.', 'error')
      return
    }
    applySlotChange(candidate.id, true)
    notify(`Vehicle entered slot ${candidate.id}`)
  }

  const vehicleExit = () => {
    const candidate = slots.find((s) => s.status === 'Occupied')
    if (!candidate) {
      notify('All parking slots are currently available.', 'error')
      return
    }
    applySlotChange(candidate.id, false)
    notify(`Vehicle exited slot ${candidate.id}`)
  }

  useEffect(() => {
    if (!autoSimulation) return
    const timer = window.setInterval(() => {
      const currentSlots = slotsRef.current
      const available = currentSlots.filter((s) => s.status === 'Available')
      const occupied = currentSlots.filter((s) => s.status === 'Occupied')
      if (!available.length && !occupied.length) return

      const shouldEnter =
        available.length > 0 && (occupied.length === 0 || Math.random() > 0.46)
      const pool = shouldEnter ? available : occupied
      if (!pool.length) return

      const candidate = pool[Math.floor(Math.random() * pool.length)]
      applySlotChange(candidate.id, shouldEnter)
    }, 8000)

    return () => window.clearInterval(timer)
  }, [autoSimulation, applySlotChange])

  const toggleSelected = (slot) => {
    const occupied = slot.status !== 'Occupied'
    applySlotChange(slot.id, occupied)
    notify(`${slot.id} marked as ${occupied ? 'Occupied' : 'Available'}`)
  }

  const confirmResetDemo = () => {
    const freshSlots = createInitialSlots()
    setAutoSimulation(false)
    setParking({ slots: freshSlots, activities: [] })
    setSelectedSlotId(null)
    setRecentSlotId(null)
    setUnreadCount(0)
    setShowResetModal(false)
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ slots: freshSlots, activities: [], autoSimulation: false })
      )
    } catch {
      // Ignore storage errors
    }
    notify('Demonstration reset to initial parking state')
  }

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId)
    setSidebarOpen(false)
    if (sectionId === 'concepts') {
      setConceptsOpen(true)
    }
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const transmissionTime = useMemo(
    () =>
      new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    [slots]
  )

  return (
    <div className="app-shell" id="dashboard">
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation menu"
        />
      )}

      <Sidebar
        open={sidebarOpen}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <Header
          onMenu={() => setSidebarOpen(true)}
          autoSimulation={autoSimulation}
          activities={activities}
          unreadCount={unreadCount}
          onMarkRead={() => setUnreadCount(0)}
        />

        <div className="dashboard-content">
          <div className="overview-row">
            <div className="stats-grid">
              <StatCard type="total" label="Total Parking Slots" value={slots.length} />
              <StatCard type="available" label="Available Slots" value={availableCount} />
              <StatCard type="occupied" label="Occupied Slots" value={occupiedCount} />
              <StatCard type="rate" label="Occupancy Rate" value={occupancyRate} suffix="%" />
            </div>
          </div>

          <section className="control-strip" aria-label="Parking simulation controls">
            <div>
              <p>Parking controls · Software simulation</p>
              <h2>Live Operations</h2>
            </div>

            <div className="controls">
              <button
                type="button"
                className="control-button entry"
                onClick={vehicleEntry}
                disabled={availableCount === 0}
              >
                <LogIn size={16} />
                Simulate Vehicle Entry
              </button>

              <button
                type="button"
                className="control-button exit"
                onClick={vehicleExit}
                disabled={occupiedCount === 0}
              >
                <LogOut size={16} />
                Simulate Vehicle Exit
              </button>

              <label className="auto-toggle" title="Toggle random simulation every 8 seconds">
                <span>
                  {autoSimulation ? <Pause size={15} /> : <Play size={15} />}
                  Auto Simulation
                </span>
                <input
                  type="checkbox"
                  checked={autoSimulation}
                  onChange={(e) => {
                    const enabled = e.target.checked
                    setAutoSimulation(enabled)
                    notify(
                      enabled
                        ? 'Auto simulation started (updates every 8s)'
                        : 'Auto simulation paused'
                    )
                  }}
                />
                <i aria-hidden="true" />
              </label>

              <button
                type="button"
                className="reset-button"
                onClick={() => setShowResetModal(true)}
              >
                <RotateCcw size={15} />
                Reset Demo
              </button>
            </div>
          </section>

          <div className="primary-grid">
            <ParkingGrid
              slots={slots}
              recentSlotId={recentSlotId}
              onSlotClick={(slot) => setSelectedSlotId(slot.id)}
            />
            <div className="right-stack">
              <SensorPanel slots={slots} autoSimulation={autoSimulation} />
              <ActivityLog activities={activities} />
            </div>
          </div>

          <ArchitectureFlow />
          <ConceptsPanel open={conceptsOpen} onToggle={() => setConceptsOpen((o) => !o)} />

          <footer className="app-footer">
            <span>ParkPulse · Intelligent IoT Parking Management (CDS4011 Academic Project)</span>
            <span>
              Conceptual MQTT/Wi-Fi software simulation · Last sync {transmissionTime}
            </span>
          </footer>
        </div>
      </main>

      <SlotDetails
        slot={selectedSlot}
        onClose={() => setSelectedSlotId(null)}
        onToggle={toggleSelected}
      />

      {showResetModal && (
        <div className="confirm-backdrop" onMouseDown={() => setShowResetModal(false)}>
          <div
            className="confirm-modal"
            onMouseDown={(e) => e.stopPropagation()}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="reset-dialog-title"
          >
            <div className="confirm-icon">
              <AlertTriangle size={22} />
            </div>
            <h3 id="reset-dialog-title">Reset Demonstration?</h3>
            <p>
              This will restore all 12 parking slots to their initial states, stop Auto Simulation,
              and clear the activity log from browser LocalStorage.
            </p>
            <div className="confirm-actions">
              <button
                type="button"
                className="confirm-cancel"
                onClick={() => setShowResetModal(false)}
              >
                Cancel
              </button>
              <button type="button" className="confirm-proceed" onClick={confirmResetDemo}>
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`toast ${toast.type}`} role="status" aria-live="polite">
          <span>
            {toast.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
          </span>
          {toast.message}
        </div>
      )}
    </div>
  )
}
