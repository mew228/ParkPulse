# ParkPulse – Intelligent IoT Parking Management System

ParkPulse is a lightweight, frontend software simulation of an Internet-of-Things (IoT) smart parking management system built for the **CDS4011 – Embedded Computing for IoT** academic course. It demonstrates how ultrasonic distance sensors, embedded controller threshold logic, wireless M2M communication concepts, and a central dashboard work together to monitor parking availability in real time.

## Problem Statement

Drivers spend avoidable time cruising for available parking spaces in congested urban areas, increasing fuel consumption, traffic congestion, and emissions. ParkPulse models how connected parking sensors detect slot occupancy and publish live availability updates to a central operations dashboard.

## Project Objectives

- Visualize 12 parking slots (`P01`–`P12`) and their real-time availability status.
- Simulate ultrasonic distance readings (`US-01`–`US-12`) with consistent threshold detection.
- Provide manual vehicle entry/exit simulation, slot-level inspection, and an 8-second Auto Simulation mode.
- Compute all dashboard metrics dynamically from live parking slot state.
- Persist demonstration state and recent events in browser `LocalStorage`.
- Map the implementation clearly to the **CDS4011 Embedded Computing for IoT** syllabus.

## Key Features

- **Real-Time Statistics Cards**: Total Slots (`12`), Available Slots, Occupied Slots, and Occupancy Rate (`%`).
- **12-Slot Visual Parking Map**: Color-coded bays (Green = Available, Red = Occupied) with sensor ID and live distance in centimetres.
- **Slot Inspection Drawer**: Displays Slot ID, status, Sensor ID, ultrasonic reading, last updated timestamp, a simulated conceptual MQTT JSON payload, and a manual status toggle.
- **Parking Control Strip**: Simulate Vehicle Entry, Simulate Vehicle Exit (with automatic empty/full guards), Auto Simulation (8s interval), and an in-app Reset Demo confirmation dialog.
- **Sensor Monitoring Panel**: Tracks all 12 connected ultrasonic sensors (`US-01`–`US-12`), average distance, live transmission status, and detection logic.
- **Recent Activity Log & Notifications**: Newest-first log of the latest 8 parking events plus a top-bar notification popover.
- **How ParkPulse Works & IoT Concepts Demonstrated**: Visual 4-stage conceptual architecture diagram and expandable academic concepts panel.

## Technologies Used

- React.js (Functional Components & Hooks)
- Vite
- JavaScript (ES Modules)
- CSS3 (Responsive Grid/Flexbox Layout)
- HTML5
- Lucide React Icons
- Browser `LocalStorage`

No backend server, database, API key, authentication, or environment variables are required.

## System Architecture

```text
1. Ultrasonic Sensor (HC-SR04 Concept)
        ↓  Measures distance (cm)
2. Embedded Controller (ESP32 Simulation)
        ↓  Evaluates < 20 cm threshold & LED actuator state
3. Wireless Communication (Wi-Fi / MQTT Simulation)
        ↓  Conceptual M2M telemetry payload
4. Central Dashboard (React UI)
        →  Updates slot map, statistics, sensors & activity log
```

## Simulated Sensor Logic

- **Distance `< 20 cm`**: Vehicle detected → Slot marked **Occupied** (Conceptual LED Actuator: `RED`)
- **Distance `≥ 20 cm`**: No vehicle detected → Slot marked **Available** (Conceptual LED Actuator: `GREEN`)

> **Important Note:** ESP32, HC-SR04 sensors, and Wi-Fi/MQTT are represented as conceptual architectural layers in this software simulation. No physical hardware or external MQTT broker is connected.

## CDS4011 – Embedded Computing for IoT Syllabus Mapping

| Syllabus Module | Topic Covered | How Demonstrated in ParkPulse |
|---|---|---|
| **Module 1: Fundamentals of IoT** | Functional characteristics, Smart Transportation, Smart Cities, M2M | Real-time monitoring, automated simulation, urban parking efficiency & M2M flow |
| **Module 2: Embedded Concepts** | Hardware & Software architecture, Application & Communication software | Conceptual sensor → ESP32 → transceiver pipeline + modular React monitoring UI |
| **Module 3: IoT Architecture & Comm** | Sensors, Actuators, Embedded Computation Units, Wi-Fi / MQTT / TCP/IP | Ultrasonic sensors (`US-01`–`US-12`), slot LED actuator indicators, conceptual MQTT JSON payload |
| **Module 4: Network Comm Interface** | IEEE 802.11 Wireless communication concepts | Conceptual Wi-Fi/MQTT transport layer connecting edge nodes to dashboard |
| **Module 5: Cloud & Reliability** | Availability, data integrity, central monitoring | `12/12` sensor availability status, consistent threshold state, LocalStorage persistence |

## Project Structure

```text
ParkPulse/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ActivityLog.jsx
│   │   ├── ArchitectureFlow.jsx
│   │   ├── ConceptsPanel.jsx
│   │   ├── Header.jsx
│   │   ├── ParkingGrid.jsx
│   │   ├── ParkingSlot.jsx
│   │   ├── SensorPanel.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SlotDetails.jsx
│   │   └── StatCard.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

## How to Install and Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Deploying on Vercel

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** (no environment variables needed).

## Limitations

ParkPulse is a frontend software simulation created for academic demonstration. It does not interface with physical ESP32 boards, real HC-SR04 ultrasonic sensors, a live MQTT broker, or a backend database; all sensor readings and vehicle movements are simulated in the browser.
