# Smart Redistribution - The Floating Inventory Platform
## Infrastructure & Logic Documentation
**Version:** 4.0 (B2B SaaS Prototype)
**Lead Engineer:** Fouad Akram

---

### 1. Platform Architecture
The "Smart Redistribution" platform is architected as a high-fidelity React-based B2B SaaS application. It follows a modular component design aimed at high scalability and performance.

*   **Frontend Framework:** React 18+ with Vite for ultra-fast HMR and build cycles.
*   **Styling Engine:** Tailwind CSS 4.0 using a custom "Premium Suez-Tech" design system.
*   **Data Visualization:** Recharts for real-time market data rendering and dynamic price decay tracking.
*   **Animation Engine:** Framer Motion (via `motion/react`) for sophisticated glassmorphism transitions and micro-interactions.
*   **Mapping & Tracking:** Custom-built tracking gateways using SVG-based route mapping and real-time state management.

### 2. Dashboard Logic & Features

#### A. Global Overview (Command Center)
This view provides the "Mission Control" perspective for platform administrators.
*   **Animated Impact Counters:** Real-time calculation of EGP capital recovered from potential waste, CO2 emissions prevented, and Nile water preserved.
*   **Dynamic Pricing Bourse:** A Recharts `AreaChart` that visualizes the "Asset Decay Curve". It shows how the price of a product decreases as it approaches its expiry date while market demand (speculative) increases.
*   **Audit Ledger:** A secure gateway to verify the financial consistency of the Escrow Pool.

#### B. Supplier Hub (FMCG Port)
Designed for major industrial producers (e.g., Juhayna, Domty).
*   **AI OCR Scan Mock:** A simulated "Upload Expiry Batch" portal that uses an OCR interface to digitize physical expiry labels from warehouse scans.
*   **Floating Inventory Table:** A detailed list of all batches currently "floating" in the market. Each row features:
    *   **Vitality Progress Bars:** Visual indicators that turn **Rose Red** when a product has less than 48 hours of life remaining.
    *   **Production & Origin Data:** Tracks the "Born Date" of the asset and its current storage node.
    *   **NFSA Compliance:** Displays required storage temperatures in Celsius.

#### C. HORECA Market (Procurement Bourse)
The high-speed marketplace for Hotels, Restaurants, and Cafes.
*   **Bourse Grid:** Optimized product cards featuring high-resolution Unsplash imagery of fresh dairy, meat, and produce.
*   **Safe-Pay Escrow Checkout:** A secure transaction modal that "locks" capital into the Unified Redistribution Escrow. Funds are only triggered for release once the cold-chain fleet delivers the goods.
*   **Product ID Overlay:** Each choice provides deep-linking into product details, including compliance temperature and storage vitality.

#### D. Logistics Gateway (Asphalt Monsters)
The nerve center for cold-chain distribution.
*   **Live Fleet Tracking:** Real-time monitoring of "Asphalt Monsters" (independent truck/tricycle fleets).
*   **IoT Data Loggers:** Visual gauges for temperature (°C) and humidity, ensuring NFSA safety standards are met during transit.
*   **Latency Monitoring:** Real-time ping stats between the hub and the IoT sensors on the trucks.

### 3. Core Logic Integrations

#### The "Floating Inventory" Concept
Instead of products being "static" in a warehouse, the code treats inventory as active "Floating Assets". An asset is either in **Stationary Hold** (Supplier Warehouse) or **Kinetic Transit** (Fleet Truck). The platform ensures visibility throughout the entire shift from producer to buyer.

#### Dynamic Pricing Engine
The platform uses a linear-decay algorithm to adjust prices automatically based on the `expiryDate`.
*   As `TimeRemaining` decreases → `CurrentPrice` approaches the `SalvageFloor`.
*   This incentivizes HORECA buyers to procure assets early enough to use them, but at a discount that reflects the shortened shelf-life.

---
**Protocol by Fouad Akram — Platform Manager & Developer.**
