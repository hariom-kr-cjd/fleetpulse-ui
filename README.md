# FleetPulse UI

Fleet & Driver Management Dashboard — Angular 15 SPA.

![CI](https://github.com/hariom-kr-cjd/fleetpulse-ui/actions/workflows/ci.yml/badge.svg)

## Tech Stack
- **Framework:** Angular 15
- **UI Library:** Angular Material 15
- **Maps:** Leaflet.js
- **Charts:** Chart.js / ng2-charts
- **Styling:** SCSS with dark theme

## Features
- JWT authentication with role-based routing (admin, fleet_manager, driver)
- **Admin Dashboard:** KPI cards, fleet map, user management (CRUD/search/filter), audit log
- **Fleet Manager Dashboard:** trip management (create/list/detail), driver directory, vehicle registry
- **Driver Dashboard:** assigned trips, active trip view (map + timeline), trip history
- **Analytics:** trips by status, vehicle utilization, driver performance charts
- **Notifications:** real-time unread count, paginated notification list
- **Profile:** edit name, phone, password
- Lazy-loaded feature modules (9 chunks)
- Reusable shared components: Layout, MapViewer, DataTable, StatusBadge, ConfirmDialog

## Getting Started

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start dev server
ng serve

# Build for production
ng build --configuration production
```

Navigate to `http://localhost:4200`. Requires fleetpulse-api running on port 3000.

## Architecture

```
src/app/
├── core/           # AuthService, guards, interceptors, API service
├── shared/         # Layout, MapViewer, DataTable, pipes, directives
└── features/
    ├── auth/       # Login & Register
    ├── admin/      # Dashboard, user management, audit log
    ├── fleet-manager/  # Trips, drivers, vehicles
    ├── driver/     # My trips, active trip, history
    ├── analytics/  # Charts
    ├── notifications/  # Notification list
    └── profile/    # User profile
```

## Related Repos
- [fleetpulse-api](https://github.com/hariom-kr-cjd/fleetpulse-api) — Node.js REST API
- [fleetpulse-notifications](https://github.com/hariom-kr-cjd/fleetpulse-notifications) — Kotlin/Ktor notification service
- [fleetpulse-infra](https://github.com/hariom-kr-cjd/fleetpulse-infra) — Docker orchestration
